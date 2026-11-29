import { useEffect, useState } from 'react';

/**
 * Router mínimo por hash (`#/panel`): GitHub Pages sirve un solo index.html,
 * y con el hash recargar cualquier pantalla funciona sin 404.
 */
export function useHashRoute(): string {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute());
      // Como una navegación real: arriba de la página
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

function readRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  return hash === '' ? '/' : hash;
}

/** Destino para un `href`. */
export const to = (path: string) => `#${path}`;

export function navigate(path: string) {
  window.location.hash = path;
}
