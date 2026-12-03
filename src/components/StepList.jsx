import { useStore } from '../store.jsx';
import { go } from '../router.js';
import Icon from './Icon.jsx';

export default function StepList() {
  const { steps, progress, state } = useStore();
  return (
    <ol className="step-list">
      {steps.map((s, idx) => {
        const done = progress.status[idx];
        const isCurrent = idx === progress.current;
        const doneTasks = s.tasks.filter((t) => state.checks[t.id]).length;
        const sub = done ? 'Concluída' : isCurrent ? `Etapa atual • ${doneTasks} de ${s.tasks.length}` : doneTasks ? `${doneTasks} de ${s.tasks.length} feitas` : 'A seguir';
        return (
          <li key={s.n}>
            <button className={'step-item' + (isCurrent ? ' current' : '') + (done ? ' done' : '')} onClick={() => go('/guia/' + s.n)}>
              <span className="step-dot">{done ? <Icon name="check" size={14} stroke={3} /> : String(s.n).padStart(2, '0')}</span>
              <span className="step-text">
                <strong>{s.short}</strong>
                <small>{sub}</small>
              </span>
              <Icon name="chevronR" size={16} className="step-chev" />
            </button>
          </li>
        );
      })}
    </ol>
  );
}
