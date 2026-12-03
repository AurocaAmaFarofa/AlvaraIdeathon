import { useEffect, useState } from 'react';

// Roteador mínimo por hash (#/guia/2): leve e funciona com o botão "voltar" do celular.
function read() {
  const h = window.location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = h.split('?');
  return { parts: path.split('/').filter(Boolean), query: new URLSearchParams(query) };
}

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export const go = (path) => {
  window.location.hash = path;
};

export const back = (fallback = '/') => {
  if (window.history.length > 1) window.history.back();
  else go(fallback);
};
