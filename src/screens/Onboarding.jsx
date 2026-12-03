import { useState } from 'react';
import { PROFILE_QUESTIONS } from '../data/guide.js';
import { useStore } from '../store.jsx';
import { go } from '../router.js';
import Icon from '../components/Icon.jsx';
import { ProgressBar } from '../components/ui.jsx';

export default function Onboarding() {
  const { state, dispatch } = useStore();
  const [answers, setAnswers] = useState(state.profile || { nome: '' });
  const [i, setI] = useState(-1); // -1 = boas-vindas

  const visible = PROFILE_QUESTIONS.filter((q) => !q.showIf || q.showIf(answers));
  const q = visible[i];

  const finish = (a) => {
    const profile = { ...a };
    if (profile.produto !== 'alimentos_preparados') profile.gas = 'nao';
    dispatch({ type: 'setProfile', profile });
    go('/');
  };

  const pick = (value) => {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    const nextVisible = PROFILE_QUESTIONS.filter((x) => !x.showIf || x.showIf(next));
    if (i + 1 >= nextVisible.length) finish(next);
    else setI(i + 1);
  };

  if (i === -1) {
    return (
      <div className="screen onboarding welcome">
        <span className="brand">alvará</span>
        <div className="welcome-art" aria-hidden="true">
          <Icon name="store" size={56} stroke={1.6} />
        </div>
        <p className="eyebrow">Vendedor ambulante • Francisco Beltrão</p>
        <h1 className="display">
          Seu alvará,
          <br />
          um passo de cada vez.
        </h1>
        <p className="lead">Responda 4 perguntas rápidas e receba um guia feito para o seu tipo de venda.</p>
        <label className="field">
          <span>Como podemos te chamar? (opcional)</span>
          <input
            value={answers.nome || ''}
            maxLength={30}
            placeholder="Seu primeiro nome"
            onChange={(e) => setAnswers({ ...answers, nome: e.target.value })}
          />
        </label>
        <button className="btn btn-primary btn-block" onClick={() => setI(0)}>
          Começar <Icon name="arrowR" size={18} />
        </button>
        <p className="fineprint">Sem cadastro. Seu progresso fica salvo só neste celular.</p>
        {state.profile && (
          <button className="link-btn center-block" onClick={() => go('/')}>
            Voltar sem alterar
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="screen onboarding">
      <div className="ob-top">
        <button className="icon-btn" onClick={() => setI(i - 1)} aria-label="Voltar">
          <Icon name="chevronL" size={22} />
        </button>
        <span className="muted small">
          {i + 1} de {visible.length}
        </span>
      </div>
      <ProgressBar value={(i + 1) / visible.length} />
      <h2 className="title-lg">{q.title}</h2>
      <p className="lead">{q.help}</p>
      <div className="options">
        {q.options.map((o) => (
          <button
            key={o.value}
            className={'option' + (answers[q.id] === o.value ? ' selected' : '')}
            onClick={() => pick(o.value)}
          >
            <span>
              <strong>{o.label}</strong>
              <small>{o.hint}</small>
            </span>
            <Icon name="chevronR" size={18} />
          </button>
        ))}
      </div>
    </div>
  );
}
