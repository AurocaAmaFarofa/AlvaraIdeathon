import { useState } from 'react';
import { useStore } from '../store.jsx';
import { go } from '../router.js';
import Icon from '../components/Icon.jsx';
import { BrandHeader, ProgressBar, TopBar, toast } from '../components/ui.jsx';
import StepList from '../components/StepList.jsx';
import { ZONES } from '../data/zones.js';

export function GuideOverview() {
  const { steps, progress } = useStore();
  return (
    <div className="screen">
      <BrandHeader />
      <p className="eyebrow">Meu guia</p>
      <h1 className="display">Seu passo a passo.</h1>
      <p className="lead">Toque em uma etapa para ver a checklist.</p>
      <div className="summary-card">
        <div className="hero-row">
          <strong>
            {progress.doneTasks} de {progress.totalTasks} tarefas
          </strong>
          <span className="muted small">
            {progress.doneCount} de {steps.length} etapas
          </span>
        </div>
        <ProgressBar value={progress.doneTasks / progress.totalTasks} />
      </div>
      <StepList />
    </div>
  );
}

export function StepScreen({ n }) {
  const { steps, state, dispatch, questions } = useStore();
  const step = steps.find((s) => s.n === n);
  const [open, setOpen] = useState(null);
  if (!step) return null;

  const done = step.tasks.filter((t) => state.checks[t.id]).length;
  const qCount = questions.filter((q) => q.step === n).length;
  const zone = ZONES.find((z) => z.id === state.zoneId);
  const isLast = n === steps.length;

  const save = () => {
    const complete = done === step.tasks.length;
    toast(complete ? 'Etapa concluída!' : 'Progresso salvo');
    if (complete && !isLast) go('/guia/' + (n + 1));
    else go('/');
  };

  return (
    <div className="screen">
      <TopBar title="Seu passo a passo" right={`${n} de ${steps.length}`} fallback="/guia" />
      <p className="eyebrow">{step.kicker}</p>
      <h1 className="display">
        {step.headline[0]}
        <br />
        {step.headline[1]}
      </h1>
      <p className="lead">{step.intro}</p>

      <div className="note-card">
        <strong>Antes de começar</strong>
        <p>{step.note}</p>
      </div>

      <section className="card checklist">
        <div className="card-head">
          <h2>Sua checklist</h2>
          <span className="muted small">
            {done} de {step.tasks.length}
          </span>
        </div>
        <ul>
          {step.tasks.map((t) => {
            const checked = !!state.checks[t.id];
            const isOpen = open === t.id;
            return (
              <li key={t.id} className="task">
                <label className="task-row">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => dispatch({ type: 'toggle', id: t.id })}
                    disabled={t.action === 'protocol'}
                  />
                  <span className="box" aria-hidden="true">
                    {checked && <Icon name="check" size={14} stroke={3} />}
                  </span>
                  <span className="task-text">
                    <strong>{t.title}</strong>
                    <small>{t.desc}</small>
                  </span>
                </label>

                {t.action === 'map' && (
                  <button className="chip-btn" onClick={() => go('/mapa')}>
                    <Icon name="map" size={16} /> {zone ? `Escolhida: ${zone.name}` : 'Abrir o mapa'}
                  </button>
                )}

                {t.action === 'protocol' && (
                  <input
                    className="inline-input"
                    inputMode="text"
                    placeholder="Ex.: 2026/004512"
                    value={state.protocolo}
                    onChange={(e) => dispatch({ type: 'setProtocolo', value: e.target.value })}
                    aria-label="Número do protocolo"
                  />
                )}

                {t.how && (
                  <>
                    <button className="how-btn" onClick={() => setOpen(isOpen ? null : t.id)} aria-expanded={isOpen}>
                      {isOpen ? 'Fechar ajuda' : 'Não tenho / como conseguir?'}
                      <Icon name={isOpen ? 'minus' : 'plus'} size={14} />
                    </button>
                    {isOpen && <p className="how-text">{t.how}</p>}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <button className="row-link" onClick={() => go('/duvidas?etapa=' + n)}>
        <Icon name="chat" size={18} />
        <span>
          <strong>Dúvidas desta etapa</strong>
          <small>
            {qCount} {qCount === 1 ? 'pergunta' : 'perguntas'} da comunidade e de profissionais
          </small>
        </span>
        <Icon name="arrowUR" size={18} />
      </button>

      <button className="btn btn-primary btn-block" onClick={save}>
        {done === step.tasks.length && !isLast ? 'Concluir e ir para a próxima' : 'Salvar meu progresso'}
      </button>
      <p className="fineprint center">Você pode voltar e completar depois.</p>

      <div className="step-nav">
        {n > 1 ? (
          <button className="link-btn" onClick={() => go('/guia/' + (n - 1))}>
            <Icon name="chevronL" size={16} /> Etapa anterior
          </button>
        ) : (
          <span />
        )}
        {!isLast && (
          <button className="link-btn" onClick={() => go('/guia/' + (n + 1))}>
            Próxima etapa <Icon name="chevronR" size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
