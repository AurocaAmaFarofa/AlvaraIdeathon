import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { buildSteps, computeProgress } from './data/guide.js';
import { SEED_QUESTIONS } from './data/community.js';

const KEY = 'alvara-beltrao-v1';

const initial = {
  profile: null, // { nome, produto, mei, ponto, gas }
  checks: {}, // { taskId: true }
  protocolo: '',
  zoneId: null, // área escolhida no mapa
  myQuestions: [], // perguntas criadas pelo usuário
  myAnswers: {}, // { questionId: [answers] }
  votes: {}, // { answerId: true }
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...initial, ...JSON.parse(raw) } : initial;
  } catch {
    return initial;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'setProfile':
      return { ...state, profile: action.profile };
    case 'toggle':
      return { ...state, checks: { ...state.checks, [action.id]: !state.checks[action.id] } };
    case 'check':
      return { ...state, checks: { ...state.checks, [action.id]: true } };
    case 'setProtocolo':
      return {
        ...state,
        protocolo: action.value,
        checks: { ...state.checks, 's3-numero': action.value.trim().length > 0 },
      };
    case 'chooseZone':
      return { ...state, zoneId: action.id, checks: { ...state.checks, 's1-mapa': true } };
    case 'ask':
      return { ...state, myQuestions: [action.question, ...state.myQuestions] };
    case 'answer': {
      const list = state.myAnswers[action.qid] || [];
      return { ...state, myAnswers: { ...state.myAnswers, [action.qid]: [...list, action.answer] } };
    }
    case 'vote':
      return { ...state, votes: { ...state.votes, [action.id]: !state.votes[action.id] } };
    case 'reset':
      return initial;
    default:
      return state;
  }
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* armazenamento cheio ou bloqueado: segue sem salvar */
    }
  }, [state]);

  const steps = useMemo(() => buildSteps(state.profile), [state.profile]);
  const progress = useMemo(() => computeProgress(steps, state.checks), [steps, state.checks]);

  const questions = useMemo(
    () =>
      [...state.myQuestions, ...SEED_QUESTIONS].map((q) => ({
        ...q,
        answers: [...q.answers, ...(state.myAnswers[q.id] || [])],
      })),
    [state.myQuestions, state.myAnswers]
  );

  const value = useMemo(
    () => ({ state, dispatch, steps, progress, questions }),
    [state, steps, progress, questions]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
