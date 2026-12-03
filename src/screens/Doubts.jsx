import { useMemo, useState } from 'react';
import { useStore } from '../store.jsx';
import { go } from '../router.js';
import Icon from '../components/Icon.jsx';
import { BrandHeader, RoleBadge, Sheet, TopBar, timeAgo, toast } from '../components/ui.jsx';
import { FAQ, FAQ_CATEGORIES } from '../data/faq.js';
import { ROLES } from '../data/community.js';

const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

export default function Doubts({ query }) {
  const { questions, steps } = useStore();
  const etapaParam = Number(query.get('etapa')) || 0;
  const [tab, setTab] = useState('comunidade');
  const [step, setStep] = useState(etapaParam);
  const [cat, setCat] = useState('Todas');
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState('f1');
  const [channels, setChannels] = useState(false);

  const s = norm(search.trim());

  const qs = useMemo(
    () =>
      questions.filter(
        (q) => (!step || q.step === step) && (!s || norm(q.title + ' ' + q.body).includes(s))
      ),
    [questions, step, s]
  );
  const faqs = FAQ.filter((f) => (cat === 'Todas' || f.cat === cat) && (!s || norm(f.q + ' ' + f.a.join(' ')).includes(s)));

  return (
    <div className="screen">
      <BrandHeader />
      <p className="eyebrow">Pode perguntar</p>
      <h1 className="display">
        Menos dúvidas.
        <br />
        Mais clareza.
      </h1>
      <p className="lead">Quem já tirou o alvará e profissionais da área respondem.</p>

      <label className="search">
        <Icon name="search" size={18} />
        <input
          type="search"
          placeholder="Qual é a sua dúvida?"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>

      <div className="segmented" role="tablist">
        <button role="tab" aria-selected={tab === 'comunidade'} className={tab === 'comunidade' ? 'on' : ''} onClick={() => setTab('comunidade')}>
          Comunidade
        </button>
        <button role="tab" aria-selected={tab === 'faq'} className={tab === 'faq' ? 'on' : ''} onClick={() => setTab('faq')}>
          Perguntas frequentes
        </button>
      </div>

      {tab === 'comunidade' ? (
        <>
          <div className="chips scroll">
            <button className={'chip' + (!step ? ' on' : '')} onClick={() => setStep(0)}>
              Todas
            </button>
            {steps.map((st) => (
              <button key={st.n} className={'chip' + (step === st.n ? ' on' : '')} onClick={() => setStep(st.n)}>
                Etapa {st.n}
              </button>
            ))}
          </div>
          {step > 0 && <p className="muted small filter-label">{steps[step - 1].title}</p>}

          <button className="btn btn-primary btn-block ask-btn" onClick={() => go('/duvidas/perguntar' + (step ? '?etapa=' + step : ''))}>
            <Icon name="plus" size={18} /> Fazer uma pergunta
          </button>

          <ul className="q-list">
            {qs.map((q) => {
              const hasPro = q.answers.some((a) => a.role === 'pro');
              return (
                <li key={q.id}>
                  <button className="q-card" onClick={() => go('/duvidas/q/' + q.id)}>
                    <span className="q-meta">
                      <span className="tag">Etapa {q.step}</span>
                      {hasPro && <span className="badge badge-pro">Respondida por profissional</span>}
                    </span>
                    <strong>{q.title}</strong>
                    <span className="q-foot">
                      <span>
                        {q.author} • {timeAgo(q.at)}
                      </span>
                      <span className={'answers' + (q.answers.length ? '' : ' none')}>
                        <Icon name="chat" size={14} /> {q.answers.length || 'Sem respostas'}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
            {!qs.length && (
              <li className="empty">
                Nenhuma pergunta encontrada. <br />
                Que tal ser o primeiro a perguntar?
              </li>
            )}
          </ul>
        </>
      ) : (
        <>
          <div className="chips scroll">
            {FAQ_CATEGORIES.map((c) => (
              <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <h2 className="section-title">O que você precisa saber</h2>
          <div className="faq">
            {faqs.map((f) => {
              const isOpen = openFaq === f.id;
              return (
                <div key={f.id} className={'faq-item' + (isOpen ? ' open' : '')}>
                  <button onClick={() => setOpenFaq(isOpen ? null : f.id)} aria-expanded={isOpen}>
                    <strong>{f.q}</strong>
                    <Icon name={isOpen ? 'minus' : 'plus'} size={16} />
                  </button>
                  {isOpen && (
                    <div className="faq-body">
                      {f.a.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {!faqs.length && <p className="empty">Nada encontrado. Tente a aba Comunidade.</p>}
          </div>
        </>
      )}

      <div className="note-card local">
        <strong>Sua dúvida é sobre uma regra local?</strong>
        <p>Taxas, prazos e exigências devem ser confirmados com a prefeitura de Francisco Beltrão.</p>
        <button className="link-btn" onClick={() => setChannels(true)}>
          Consultar canais da prefeitura <Icon name="arrowUR" size={16} />
        </button>
      </div>

      <Sheet open={channels} onClose={() => setChannels(false)} title="Canais da prefeitura">
        <ul className="channel-list">
          <li>
            <Icon name="store" />
            <span>
              <strong>Atendimento presencial</strong>
              <small>Setor de Fiscalização e Tributação da prefeitura, em dias úteis.</small>
            </span>
          </li>
          <li>
            <Icon name="guide" />
            <span>
              <strong>Protocolo online</strong>
              <small>Pedidos e acompanhamento pelo portal da prefeitura.</small>
            </span>
          </li>
          <li>
            <Icon name="info" />
            <span>
              <strong>Sala do Empreendedor</strong>
              <small>Ajuda gratuita para abrir MEI e entender as taxas.</small>
            </span>
          </li>
        </ul>
        <p className="fineprint">Informações ilustrativas do protótipo. Na versão final, estes canais viriam da prefeitura.</p>
      </Sheet>
    </div>
  );
}

export function QuestionScreen({ id }) {
  const { questions, state, dispatch } = useStore();
  const q = questions.find((x) => x.id === id);
  const [body, setBody] = useState('');
  const [role, setRole] = useState('veterano');
  const [name, setName] = useState(state.profile?.nome || '');

  if (!q) {
    return (
      <div className="screen">
        <TopBar title="Pergunta" fallback="/duvidas" />
        <p className="empty">Pergunta não encontrada.</p>
      </div>
    );
  }

  const score = (a) => (a.votes || 0) + (state.votes[a.id] ? 1 : 0);
  const sorted = [...q.answers].sort((a, b) => (b.role === 'pro') - (a.role === 'pro') || score(b) - score(a));

  const send = (e) => {
    e.preventDefault();
    if (body.trim().length < 3) return;
    dispatch({
      type: 'answer',
      qid: q.id,
      answer: { id: 'u' + Date.now(), author: name.trim() || 'Você', role, at: Date.now(), body: body.trim(), votes: 0, mine: true },
    });
    setBody('');
    toast('Resposta publicada');
  };

  return (
    <div className="screen">
      <TopBar title="Pergunta" right={`Etapa ${q.step}`} fallback="/duvidas" />
      <article className="q-detail">
        <span className="q-meta">
          <span className="tag">Etapa {q.step}</span>
          <RoleBadge role={q.role} roles={ROLES} />
        </span>
        <h1 className="title-lg">{q.title}</h1>
        {q.body && <p>{q.body}</p>}
        <p className="muted small">
          {q.author} • {timeAgo(q.at)}
        </p>
      </article>

      <h2 className="section-title">
        {q.answers.length} {q.answers.length === 1 ? 'resposta' : 'respostas'}
      </h2>
      <ul className="answers-list">
        {sorted.map((a) => (
          <li key={a.id} className={'answer' + (a.role === 'pro' ? ' pro' : '')}>
            <div className="answer-head">
              <span className="avatar" aria-hidden="true">
                {a.author[0]}
              </span>
              <span>
                <strong>{a.author}</strong> <RoleBadge role={a.role} roles={ROLES} />
                <small className="muted"> {timeAgo(a.at)}</small>
              </span>
            </div>
            <p>{a.body}</p>
            <button
              className={'vote' + (state.votes[a.id] ? ' on' : '')}
              onClick={() => dispatch({ type: 'vote', id: a.id })}
              aria-pressed={!!state.votes[a.id]}
            >
              <Icon name="thumb" size={14} /> Útil • {score(a)}
            </button>
          </li>
        ))}
        {!q.answers.length && <li className="empty">Ainda sem respostas. Já passou por isso? Ajude abaixo.</li>}
      </ul>

      <form className="card form" onSubmit={send}>
        <h2>Responder</h2>
        <label className="field">
          <span>Seu nome</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} placeholder="Como quer aparecer" />
        </label>
        <fieldset className="field">
          <span>Você é…</span>
          <div className="chips">
            {Object.entries(ROLES).map(([k, r]) => (
              <button type="button" key={k} className={'chip' + (role === k ? ' on' : '')} onClick={() => setRole(k)}>
                {r.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="field">
          <span>Sua resposta</span>
          <textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Conte o que você sabe ou como fez" />
        </label>
        <button className="btn btn-primary btn-block" disabled={body.trim().length < 3}>
          Publicar resposta
        </button>
      </form>
    </div>
  );
}

export function AskScreen({ query }) {
  const { steps, state, dispatch } = useStore();
  const [step, setStep] = useState(Number(query.get('etapa')) || 1);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [name, setName] = useState(state.profile?.nome || '');

  const submit = (e) => {
    e.preventDefault();
    if (title.trim().length < 5) return;
    const id = 'uq' + Date.now();
    dispatch({
      type: 'ask',
      question: { id, step, author: name.trim() || 'Você', role: 'iniciante', at: Date.now(), title: title.trim(), body: body.trim(), answers: [], mine: true },
    });
    toast('Pergunta publicada');
    window.location.replace('#/duvidas/q/' + id);
  };

  return (
    <div className="screen">
      <TopBar title="Nova pergunta" fallback="/duvidas" />
      <p className="lead">Pergunte de forma simples. Quem já passou por isso ou profissionais da área vão responder.</p>
      <form className="card form" onSubmit={submit}>
        <label className="field">
          <span>Sua pergunta</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="Ex.: Posso vender em frente ao mercado?" />
        </label>
        <label className="field">
          <span>Detalhes (opcional)</span>
          <textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="O que você vende, onde, em que horário…" />
        </label>
        <label className="field">
          <span>Sobre qual etapa?</span>
          <select value={step} onChange={(e) => setStep(Number(e.target.value))}>
            {steps.map((s) => (
              <option key={s.n} value={s.n}>
                Etapa {s.n} • {s.short}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Seu nome (opcional)</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} />
        </label>
        <button className="btn btn-primary btn-block" disabled={title.trim().length < 5}>
          Publicar pergunta
        </button>
        <p className="fineprint center">Não coloque CPF, telefone ou outros dados pessoais.</p>
      </form>
    </div>
  );
}
