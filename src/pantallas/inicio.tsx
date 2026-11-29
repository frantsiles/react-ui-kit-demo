import { Badge, Card, CardBody, CardHeader, Grid, Link, Stack, Text } from '@frantsiles/components';
import { faltantes } from '../demo/faltantes';
import { Pagina } from '../demo/pagina';
import { to } from '../demo/router';

const secciones = [
  {
    titulo: 'Formularios',
    descripcion: 'Registro con validación, perfil, checkout por pasos, búsqueda con filtros y ajustes.',
    enlaces: [
      ['/formularios/registro', 'Registro'],
      ['/formularios/perfil', 'Perfil'],
      ['/formularios/checkout', 'Checkout por pasos'],
      ['/formularios/busqueda', 'Búsqueda y filtros'],
      ['/formularios/ajustes', 'Ajustes'],
    ],
  },
  {
    titulo: 'Panel de datos',
    descripcion: 'Grilla con búsqueda, filtros, orden, paginación, acciones masivas y confirmaciones.',
    enlaces: [['/panel', 'Panel de clientes']],
  },
  {
    titulo: 'Detalle y edición',
    descripcion: 'Ficha con pestañas, edición en panel lateral, historial y documentos.',
    enlaces: [['/clientes/c-1042', 'Ficha de cliente']],
  },
  {
    titulo: 'Acceso y estados',
    descripcion: 'Inicio de sesión, recuperar contraseña, estados vacíos, errores y carga.',
    enlaces: [
      ['/login', 'Inicio de sesión'],
      ['/recuperar', 'Recuperar contraseña'],
      ['/estados', 'Estados de pantalla'],
    ],
  },
] as const;

export function Inicio() {
  const cantidadFaltantes = Object.keys(faltantes).length;
  return (
    <Pagina
      titulo="Demo del UI kit"
      descripcion="Pantallas de una app real armadas solo con @frantsiles/components. Lo que el kit no resuelve queda marcado como faltante."
    >
      <Text variant="body-lg">
        Cambia el tema y el idioma en «Preferencias», arriba: toda la demo cambia con ellos.
        Todo funciona con teclado y lector de pantalla.
      </Text>
      <Grid minItemWidth="18rem" gap="lg">
        {secciones.map((seccion) => (
          <Card key={seccion.titulo} as="section">
            <CardHeader title={seccion.titulo} headingLevel={2} description={seccion.descripcion} />
            <CardBody>
              <Stack as="ul" gap="xs">
                {seccion.enlaces.map(([path, texto]) => (
                  <li key={path}>
                    <Link href={to(path)}>{texto}</Link>
                  </li>
                ))}
              </Stack>
            </CardBody>
          </Card>
        ))}
        <Card as="section" variant="subtle">
          <CardHeader
            title="Componentes faltantes"
            headingLevel={2}
            description={
              cantidadFaltantes === 0
                ? 'Hoy no falta ninguno: el kit cubre todo lo que estas pantallas necesitaron.'
                : 'Lo que estas pantallas necesitaron y el kit todavía no tiene.'
            }
            actions={<Badge tone={cantidadFaltantes === 0 ? 'success' : 'warning'} srText="componentes">{cantidadFaltantes}</Badge>}
          />
          <CardBody>
            <Link href={to('/faltantes')}>Ver la lista y los ya incorporados</Link>
          </CardBody>
        </Card>
      </Grid>
    </Pagina>
  );
}
