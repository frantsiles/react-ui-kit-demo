import { Alert, Link } from '@frantsiles/components';
import { faltantes, type FaltanteId } from './faltantes';
import { to } from './router';

/** Nota en la pantalla: aquí iría un componente que el kit todavía no tiene. */
export function Faltante({ id }: { id: FaltanteId }) {
  const faltante = faltantes[id];
  if (!faltante) return null;
  return (
    <Alert tone="warning" title={`Falta en el kit: ${faltante.componente}`}>
      {faltante.necesidad} Mientras tanto: {sinMarcas(faltante.alternativa)}{' '}
      <Link href={to('/faltantes')}>Ver todos los faltantes</Link>
    </Alert>
  );
}

/** Quita los `backticks` de los textos pensados para Markdown. */
export const sinMarcas = (texto: string) => texto.replaceAll('`', '');
