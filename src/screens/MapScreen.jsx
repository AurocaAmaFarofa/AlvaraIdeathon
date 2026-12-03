import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Polygon, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useStore } from '../store.jsx';
import { go } from '../router.js';
import Icon from '../components/Icon.jsx';
import { BrandHeader, Sheet, toast } from '../components/ui.jsx';
import {
  CITY_CENTER,
  ZONES,
  TYPE_LABEL,
  PERIODS,
  coversPeriod,
  formatDays,
  formatHours,
  isOpenAt,
} from '../data/zones.js';
import { PRODUCT_LABEL } from '../data/guide.js';

const COLORS = { permitida: '#2e8b57', restrita: '#d4930f', proibida: '#c9453a' };

const FILTERS = [
  { key: 'todas', label: 'Todas' },
  { key: 'agora', label: 'Liberadas agora' },
  { key: 'manha', label: 'Manhã' },
  { key: 'tarde', label: 'Tarde' },
  { key: 'noite', label: 'Noite' },
  { key: 'meu', label: 'Aceitam meu produto' },
];

function FlyTo({ zone, me }) {
  const map = useMap();
  useEffect(() => {
    if (zone) map.flyToBounds(zone.coords, { maxZoom: 16, duration: 0.6 });
  }, [zone, map]);
  useEffect(() => {
    if (me) map.flyTo(me, 16, { duration: 0.6 });
  }, [me, map]);
  return null;
}

export default function MapScreen() {
  const { state, dispatch } = useStore();
  const [filter, setFilter] = useState('todas');
  const [selected, setSelected] = useState(null);
  const [me, setMe] = useState(null);
  const now = new Date();
  const produto = state.profile?.produto;

  const matches = useMemo(() => {
    const m = {};
    for (const z of ZONES) {
      let ok = true;
      if (filter === 'agora') ok = isOpenAt(z, now);
      else if (PERIODS[filter]) ok = coversPeriod(z, PERIODS[filter]);
      else if (filter === 'meu') ok = z.products.includes(produto);
      m[z.id] = ok;
    }
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, produto]);

  const locate = () => {
    if (!navigator.geolocation) return toast('Localização indisponível');
    navigator.geolocation.getCurrentPosition(
      (p) => setMe([p.coords.latitude, p.coords.longitude]),
      () => toast('Não foi possível obter sua localização'),
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const choose = (z) => {
    dispatch({ type: 'chooseZone', id: z.id });
    setSelected(null);
    toast('Área salva no seu guia');
  };

  const sorted = [...ZONES].sort((a, b) => matches[b.id] - matches[a.id]);

  return (
    <div className="screen map-screen">
      <BrandHeader />
      <p className="eyebrow">Onde posso vender?</p>
      <h1 className="display small-display">Áreas para ambulantes</h1>
      <div className="demo-flag">
        <Icon name="info" size={14} /> Dados fictícios, simulando informações da prefeitura.
      </div>

      <div className="chips scroll">
        {FILTERS.map((f) => (
          <button key={f.key} className={'chip' + (filter === f.key ? ' on' : '')} onClick={() => setFilter(f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="map-wrap">
        <MapContainer center={CITY_CENTER} zoom={15} scrollWheelZoom={false} className="map" attributionControl>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
          {ZONES.map((z) => {
            const active = matches[z.id];
            const isChosen = state.zoneId === z.id;
            return (
              <Polygon
                key={z.id}
                positions={z.coords}
                pathOptions={{
                  color: isChosen ? '#173b2f' : COLORS[z.type],
                  weight: isChosen ? 4 : 2,
                  fillColor: COLORS[z.type],
                  fillOpacity: active ? 0.38 : 0.08,
                  opacity: active ? 1 : 0.35,
                  dashArray: z.type === 'proibida' ? '6 4' : null,
                }}
                eventHandlers={{ click: () => setSelected(z) }}
              >
                <Tooltip direction="top" sticky>
                  {z.name}
                </Tooltip>
              </Polygon>
            );
          })}
          {me && <CircleMarker center={me} radius={8} pathOptions={{ color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }} />}
          <FlyTo zone={selected} me={me} />
        </MapContainer>
        <button className="locate-btn" onClick={locate} aria-label="Usar minha localização">
          <Icon name="locate" size={20} />
        </button>
      </div>

      <div className="legend">
        <span>
          <i style={{ background: COLORS.permitida }} /> Liberada
        </span>
        <span>
          <i style={{ background: COLORS.restrita }} /> Horário restrito
        </span>
        <span>
          <i style={{ background: COLORS.proibida }} /> Proibida
        </span>
      </div>

      <h2 className="section-title">Áreas ({ZONES.filter((z) => matches[z.id]).length} no filtro)</h2>
      <ul className="zone-list">
        {sorted.map((z) => {
          const open = isOpenAt(z, now);
          return (
            <li key={z.id}>
              <button className={'zone-item' + (matches[z.id] ? '' : ' dim')} onClick={() => setSelected(z)}>
                <i className="zone-dot" style={{ background: COLORS[z.type] }} />
                <span className="step-text">
                  <strong>
                    {z.name} {state.zoneId === z.id && <span className="badge badge-vet">Sua área</span>}
                  </strong>
                  <small>
                    {z.type === 'proibida' ? 'Venda proibida' : `${formatHours(z.hours)} • ${open ? 'aberta agora' : 'fechada agora'}`}
                  </small>
                </span>
                <Icon name="chevronR" size={16} />
              </button>
            </li>
          );
        })}
      </ul>

      <Sheet open={!!selected} onClose={() => setSelected(null)} title={selected?.name}>
        {selected && <ZoneDetails z={selected} produto={produto} chosen={state.zoneId === selected.id} onChoose={choose} />}
      </Sheet>
    </div>
  );
}

function ZoneDetails({ z, produto, chosen, onChoose }) {
  const open = isOpenAt(z);
  const accepted = z.products.includes(produto);
  const livres = z.vagas != null ? z.vagas - z.ocupadas : null;
  return (
    <div className="zone-details">
      <div className="zone-tags">
        <span className={'pill pill-' + z.type}>{TYPE_LABEL[z.type]}</span>
        {z.type !== 'proibida' && <span className={'pill ' + (open ? 'pill-open' : 'pill-closed')}>{open ? 'Aberta agora' : 'Fechada agora'}</span>}
      </div>

      {z.type !== 'proibida' && (
        <dl className="zone-facts">
          <div>
            <dt>
              <Icon name="clock" size={16} /> Horário
            </dt>
            <dd>{formatHours(z.hours)}</dd>
          </div>
          <div>
            <dt>Dias</dt>
            <dd>{formatDays(z.days)}</dd>
          </div>
          <div>
            <dt>Vagas livres</dt>
            <dd>{livres > 0 ? `${livres} de ${z.vagas}` : 'Lotada no momento'}</dd>
          </div>
        </dl>
      )}

      {produto && z.type !== 'proibida' && (
        <p className={'accept ' + (accepted ? 'ok' : 'no')}>
          <Icon name={accepted ? 'check' : 'close'} size={16} />
          {accepted ? 'Seu produto é aceito aqui' : `${PRODUCT_LABEL[produto]} não é aceito aqui`}
        </p>
      )}

      <ul className="rules">
        {z.rules.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      {z.type !== 'proibida' &&
        (chosen ? (
          <button className="btn btn-ghost btn-block" onClick={() => go('/guia/1')}>
            Esta é a sua área • ver etapa 1
          </button>
        ) : (
          <button className="btn btn-primary btn-block" disabled={!accepted || livres <= 0} onClick={() => onChoose(z)}>
            {!accepted ? 'Não aceita seu produto' : livres <= 0 ? 'Sem vagas no momento' : 'Escolher esta área'}
          </button>
        ))}
    </div>
  );
}
