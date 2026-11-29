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

export const faltantes = {
  numberInput: {
    componente: 'NumberInput',
    necesidad:
      'Cantidades y montos con botones de sumar/restar, mínimo, máximo, paso y formato del idioma (1.234,50).',
    alternativa: '`Input type="number"` con `inputMode`: sin formato regional ni botones accesibles.',
    pantallas: ['/formularios/checkout', '/formularios/busqueda'],
    prioridad: 'alta',
  },
  errorSummary: {
    componente: 'ErrorSummary',
    necesidad:
      'Resumen de errores arriba del formulario al enviar, con enlaces a cada campo y foco automático (patrón GOV.UK, ayuda a WCAG 3.3.1).',
    alternativa: 'Un `Alert` con una lista de `Link` armada a mano y el foco movido por la pantalla.',
    pantallas: ['/formularios/registro', '/formularios/checkout'],
    prioridad: 'alta',
  },
  progressBar: {
    componente: 'ProgressBar / Meter',
    necesidad:
      'Progreso con valor (subida de archivos, perfil completo) y medidor (fortaleza de la contraseña, uso de cuota).',
    alternativa: 'Texto ("Perfil completo al 60 %") y un `Badge`; `Spinner` es solo indeterminado.',
    pantallas: ['/formularios/registro', '/formularios/perfil', '/clientes/c-1042'],
    prioridad: 'alta',
  },
  emptyState: {
    componente: 'EmptyState',
    necesidad: 'Estado vacío con ícono, título, explicación y acción, igual en todas las listas.',
    alternativa: '`Card` + `Heading` + `Text` + `Button`, con estilos repetidos en cada pantalla.',
    pantallas: ['/estados', '/panel'],
    prioridad: 'alta',
  },
  inputGroup: {
    componente: 'InputGroup (prefijo y sufijo de texto)',
    necesidad: 'Texto pegado al campo: "₡", "+506", "kg", "https://". `startIcon` solo admite íconos decorativos.',
    alternativa: 'La unidad va en la etiqueta ("Monto (₡)") o en la ayuda.',
    pantallas: ['/formularios/registro', '/formularios/checkout'],
    prioridad: 'media',
  },
  dateRangePicker: {
    componente: 'DateRangePicker',
    necesidad: 'Elegir "desde / hasta" en un solo campo y un calendario con el rango marcado.',
    alternativa: 'Dos `DatePicker` con `min` y `max` cruzados.',
    pantallas: ['/panel', '/formularios/busqueda'],
    prioridad: 'media',
  },
  slider: {
    componente: 'Slider / RangeSlider',
    necesidad: 'Elegir un valor o rango arrastrando (precio, distancia), con flechas del teclado.',
    alternativa: 'Dos campos numéricos "mínimo" y "máximo".',
    pantallas: ['/formularios/busqueda'],
    prioridad: 'media',
  },
  toggleButtonGroup: {
    componente: 'ToggleButtonGroup (control segmentado)',
    necesidad: 'Cambiar de vista (lista / tarjetas) o filtrar con botones que quedan presionados.',
    alternativa: '`RadioGroup` horizontal: funciona, pero no se ve como botones.',
    pantallas: ['/formularios/busqueda'],
    prioridad: 'media',
  },
  statCard: {
    componente: 'Stat (indicador / KPI)',
    necesidad: 'Cifra destacada con etiqueta, variación (▲ 12 %) y contexto, accesible como un solo bloque.',
    alternativa: '`Card` con `Text` y `Badge` armados a mano.',
    pantallas: ['/panel'],
    prioridad: 'media',
  },
  toolbar: {
    componente: 'Toolbar',
    necesidad: 'Barra de acciones sobre una selección (patrón APG Toolbar: una parada de Tab y flechas).',
    alternativa: '`Inline` con `Button`: cada botón es una parada de Tab.',
    pantallas: ['/panel'],
    prioridad: 'media',
  },
  descriptionList: {
    componente: 'DescriptionList',
    necesidad: 'Pares etiqueta-valor de una ficha (correo, teléfono, plan) con `<dl>` y en columnas según el ancho.',
    alternativa: '`<dl>` con clases de Tailwind del kit, armado a mano.',
    pantallas: ['/clientes/c-1042'],
    prioridad: 'media',
  },
  timeline: {
    componente: 'Timeline / ActivityFeed',
    necesidad: 'Historial de eventos con fecha, autor e ícono por tipo.',
    alternativa: 'Una lista (`Stack as="ol"`) con `Avatar`, `Text` y `Badge`.',
    pantallas: ['/clientes/c-1042'],
    prioridad: 'baja',
  },
  timeField: {
    componente: 'TimeField',
    necesidad: 'Hora por partes (hh:mm) con el formato del idioma, como `DatePicker` pero para horas.',
    alternativa: '`Input type="time"` del navegador: cambia mucho entre navegadores.',
    pantallas: ['/formularios/ajustes'],
    prioridad: 'baja',
  },
  iconos: {
    componente: 'Íconos de uso común',
    necesidad:
      'Faltan en @frantsiles/icons: ajustes (engranaje), notificaciones (campana), filtro, inicio (casa), cerrar sesión, sol/luna (tema) y globo (idioma).',
    alternativa: 'Botones con texto ("Preferencias") en vez de un botón de ícono.',
    pantallas: ['/', '/panel'],
    prioridad: 'media',
  },
  filterChip: {
    componente: 'FilterChip',
    necesidad: 'Filtros rápidos que se activan con un clic (`aria-pressed`). `Tag` no es interactivo a propósito.',
    alternativa: '`CheckboxGroup` horizontal.',
    pantallas: ['/panel'],
    prioridad: 'baja',
  },
} satisfies Record<string, Faltante>;

export type FaltanteId = keyof typeof faltantes;

/** Detalles de componentes que ya existen, encontrados al armar la demo. */
export const hallazgos = [
  {
    componente: 'DatePicker',
    detalle:
      'El `id` del `Field` queda en un grupo que no recibe el foco: un enlace o `getElementById(id).focus()` (resumen de errores, foco al primer campo inválido) no llega al campo.',
    sugerencia: 'Poner el `id` en la primera parte de la fecha, o reenviar el foco desde el grupo.',
  },
] as const;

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
