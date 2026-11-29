import { Link, Text } from '@frantsiles/components';
import { Pagina } from '../demo/pagina';
import { to } from '../demo/router';

export function NoEncontrada() {
  return (
    <Pagina titulo="Página no encontrada">
      <Text>
        Esta dirección no existe en la demo. <Link href={to('/')}>Volver al inicio</Link>
      </Text>
    </Pagina>
  );
}
