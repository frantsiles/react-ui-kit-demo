/**
 * Componentes que el kit no tiene y que estas pantallas necesitarían. Cada
 * pantalla muestra los suyos con `<Faltante id="…" />`; la página
 * "Componentes faltantes" los reúne todos. Es la lista de trabajo para la
 * próxima fase del kit.
 */
export interface Faltante {
  /** Nombre que tendría en el kit. */
  componente: string;
  /** Para qué hace falta. */
  necesidad: string;
  /** Cómo se resolvió en la demo mientras tanto. */
  alternativa: string;
  /** Pantallas donde aparece (rutas de la demo). */
  pantallas: string[];
  prioridad: 'alta' | 'media' | 'baja';
}

/** Hoy vacía: el kit ya cubre todo lo que estas pantallas necesitaron. */
export const faltantes: Record<string, Faltante> = {};

/**
 * Faltantes que el kit ya incorporó (0.1.0-beta.2) y que la demo usa en estas
 * pantallas en lugar de la alternativa.
 */
export const incorporados = [
  { componente: 'NumberInput', pantallas: ['/formularios/checkout'] },
  { componente: 'ErrorSummary', pantallas: ['/formularios/registro', '/formularios/checkout'] },
  { componente: 'ProgressBar / Meter', pantallas: ['/formularios/registro', '/formularios/perfil', '/clientes/c-1042'] },
  { componente: 'EmptyState', pantallas: ['/estados', '/panel', '/formularios/busqueda'] },
  { componente: 'InputGroup (prefijo y sufijo de texto)', pantallas: ['/formularios/registro', '/formularios/checkout'] },
  { componente: 'DateRangePicker', pantallas: ['/panel'] },
  { componente: 'Slider / RangeSlider', pantallas: ['/formularios/busqueda'] },
  { componente: 'ToggleButtonGroup (control segmentado)', pantallas: ['/formularios/busqueda'] },
  { componente: 'Stat (indicador / KPI)', pantallas: ['/panel'] },
  { componente: 'Toolbar', pantallas: ['/panel'] },
  { componente: 'DescriptionList', pantallas: ['/clientes/c-1042'] },
  { componente: 'Timeline / ActivityFeed', pantallas: ['/clientes/c-1042'] },
  { componente: 'TimeField', pantallas: ['/formularios/ajustes'] },
  { componente: 'Íconos de uso común', pantallas: ['/'] },
  { componente: 'FilterChip', pantallas: ['/panel'] },
  { componente: 'DatePicker enfocable por el id del Field', pantallas: ['/formularios/registro', '/formularios/checkout'] },
] as const;

export type FaltanteId = string;

/** Detalles de componentes que ya existen, encontrados al armar la demo. */
export const hallazgos: readonly { componente: string; detalle: string; sugerencia: string }[] = [];

/** Evaluados y descartados: el kit ya alcanza o es mejor no tenerlos. */
export const descartados = [
  {
    componente: 'PinInput / OTP',
    motivo:
      'Un solo `Input` con `inputMode="numeric"` y `autoComplete="one-time-code"` es más accesible que seis casillas, y el sistema autocompleta el código del SMS.',
  },
  {
    componente: 'Modal de "¿Seguro?" propio',
    motivo: '`AlertDialog` ya cubre las confirmaciones, con el foco en "Cancelar".',
  },
  {
    componente: 'Gráficos',
    motivo: 'Fuera del alcance de un kit de componentes: mejor una librería de gráficos con los tokens del kit.',
  },
] as const;
