import { createContext, use, useEffect, useState, type ReactNode } from 'react';

export type Tema = 'light' | 'dark' | 'high-contrast';
export type Idioma = 'es' | 'en';

interface Preferencias {
  tema: Tema;
  idioma: Idioma;
  setTema: (tema: Tema) => void;
  setIdioma: (idioma: Idioma) => void;
}

const PreferenciasContext = createContext<Preferencias | null>(null);

function leer<T extends string>(clave: string, permitidos: readonly T[], porDefecto: T): T {
  try {
    const valor = localStorage.getItem(clave);
    return permitidos.find((p) => p === valor) ?? porDefecto;
  } catch {
    return porDefecto;
  }
}

function guardar(clave: string, valor: string) {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    // Sin almacenamiento (modo privado): la preferencia dura hasta recargar
  }
}

/** Tema e idioma de la demo, recordados en el navegador. */
export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>(() =>
    leer('demo:tema', ['light', 'dark', 'high-contrast'], 'light'),
  );
  const [idioma, setIdioma] = useState<Idioma>(() => leer('demo:idioma', ['es', 'en'], 'es'));

  useEffect(() => {
    // El kit lee el tema de data-theme en <html> (sin atributo = claro)
    const root = document.documentElement;
    if (tema === 'light') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', tema);
    guardar('demo:tema', tema);
  }, [tema]);

  useEffect(() => {
    document.documentElement.lang = idioma;
    guardar('demo:idioma', idioma);
  }, [idioma]);

  return (
    <PreferenciasContext value={{ tema, idioma, setTema, setIdioma }}>
      {children}
    </PreferenciasContext>
  );
}

export function usePreferencias(): Preferencias {
  const contexto = use(PreferenciasContext);
  if (!contexto) throw new Error('usePreferencias va dentro de PreferenciasProvider');
  return contexto;
}
