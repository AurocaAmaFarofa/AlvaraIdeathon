import { lazy, Suspense } from 'react';
import { useStore } from './store.jsx';
import { useRoute } from './router.js';
import { TabBar, ToastHost } from './components/ui.jsx';
import Onboarding from './screens/Onboarding.jsx';
import Home from './screens/Home.jsx';
import { GuideOverview, StepScreen } from './screens/Guide.jsx';
import Doubts, { AskScreen, QuestionScreen } from './screens/Doubts.jsx';

// O mapa (Leaflet) só é baixado quando o usuário abre a aba Mapa.
const MapScreen = lazy(() => import('./screens/MapScreen.jsx'));

export default function App() {
  const { state } = useStore();
  const { parts, query } = useRoute();
  const [section = '', a, b] = parts;

  if (!state.profile || section === 'perfil') {
    return (
      <div className="app">
        <Onboarding />
        <ToastHost />
      </div>
    );
  }

  let screen;
  if (section === 'guia') screen = a ? <StepScreen key={a} n={Number(a)} /> : <GuideOverview />;
  else if (section === 'mapa') screen = <MapScreen />;
  else if (section === 'duvidas') {
    if (a === 'q') screen = <QuestionScreen key={b} id={b} />;
    else if (a === 'perguntar') screen = <AskScreen query={query} />;
    else screen = <Doubts key={query.toString()} query={query} />;
  } else screen = <Home />;

  return (
    <div className="app">
      <main className="content">
        <Suspense fallback={<div className="loading">Carregando mapa…</div>}>{screen}</Suspense>
      </main>
      <TabBar active={section} />
      <ToastHost />
    </div>
  );
}
