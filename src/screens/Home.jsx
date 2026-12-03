import { useStore } from '../store.jsx';
import { go } from '../router.js';
import Icon from '../components/Icon.jsx';
import { BrandHeader, ProgressBar } from '../components/ui.jsx';
import { PRODUCT_LABEL } from '../data/guide.js';
import { ZONES } from '../data/zones.js';
import StepList from '../components/StepList.jsx';

export default function Home() {
  const { state, dispatch, steps, progress } = useStore();
  const { current, doneCount } = progress;
  const allDone = current >= steps.length;
  const step = steps[Math.min(current, steps.length - 1)];
  const zone = ZONES.find((z) => z.id === state.zoneId);
  const nome = state.profile?.nome?.trim();

  return (
    <div className="screen">
      <BrandHeader />
      <p className="eyebrow">{nome ? `Olá, ${nome}` : 'Seu negócio, regularizado'}</p>
      <h1 className="display">
        Seu alvará,
        <br />
        um passo de cada vez.
      </h1>
      <p className="lead">Entenda o processo sem complicação.</p>

      <section className="hero-card">
        <div className="hero-row">
          <span className="eyebrow on-dark">Seu progresso</span>
          <span className="small on-dark-muted">
            {doneCount} de {steps.length} etapas
          </span>
        </div>
        <ProgressBar value={doneCount / steps.length} />
        {allDone ? (
          <>
            <h2 className="hero-title">Parabéns! Guia concluído 🎉</h2>
            <p className="on-dark-muted small">Seu alvará está em dia. Lembre-se de renovar todo ano.</p>
            <button className="btn btn-lime btn-block" onClick={() => go('/guia')}>
              Ver meu guia <Icon name="arrowR" size={18} />
            </button>
          </>
        ) : (
          <>
            <h2 className="hero-title">
              <span className="num">{String(step.n).padStart(2, '0')}</span> {step.title}
            </h2>
            <p className="on-dark-muted small">{step.intro}</p>
            <button className="btn btn-lime btn-block" onClick={() => go('/guia/' + step.n)}>
              Continuar meu guia <Icon name="arrowR" size={18} />
            </button>
          </>
        )}
      </section>

      <div className="quick-grid">
        <button className="quick" onClick={() => go('/mapa')}>
          <Icon name="map" />
          <span>
            <strong>Onde posso vender?</strong>
            <small>{zone ? `Sua área: ${zone.name}` : 'Ver áreas e horários'}</small>
          </span>
        </button>
        <button className="quick" onClick={() => go('/duvidas')}>
          <Icon name="chat" />
          <span>
            <strong>Tirar uma dúvida</strong>
            <small>Comunidade e profissionais</small>
          </span>
        </button>
      </div>

      <h2 className="section-title">Seu caminho até o alvará</h2>
      <StepList />

      <div className="profile-card">
        <div>
          <span className="eyebrow">Seu perfil</span>
          <p className="small">
            {PRODUCT_LABEL[state.profile?.produto]} • {state.profile?.ponto === 'fixo' ? 'Ponto fixo' : 'Ambulante móvel'} •{' '}
            {state.profile?.mei === 'sim' ? 'Com MEI' : 'Sem MEI'}
          </p>
        </div>
        <button className="link-btn" onClick={() => go('/perfil')}>
          Alterar
        </button>
      </div>

      <p className="disclaimer">
        Protótipo com regras e áreas ilustrativas de Francisco Beltrão. Confirme as orientações com a prefeitura.
      </p>
      <button
        className="link-btn reset"
        onClick={() => {
          if (confirm('Apagar todo o progresso salvo neste aparelho e recomeçar?')) {
            dispatch({ type: 'reset' });
            go('/');
          }
        }}
      >
        <Icon name="refresh" size={14} /> Recomeçar demonstração
      </button>
    </div>
  );
}
