import {
  AppShell,
  Footer,
  FooterLink,
  FooterSection,
  Header,
  SideNav,
  SideNavGroup,
  SideNavLink,
  Text,
} from '@frantsiles/components';
import { IconFile, IconHome, IconLock, IconTriangleAlert, IconUser } from '@frantsiles/icons';
import type { ReactNode } from 'react';
import { Marca, PreferenciasControles } from './demo/cabecera';
import { to, useHashRoute } from './demo/router';
import { Ajustes } from './pantallas/ajustes';
import { Busqueda } from './pantallas/busqueda';
import { Checkout } from './pantallas/checkout';
import { Cliente } from './pantallas/cliente';
import { Estados } from './pantallas/estados';
import { Faltantes } from './pantallas/faltantes';
import { Inicio } from './pantallas/inicio';
import { Login } from './pantallas/login';
import { NoEncontrada } from './pantallas/no-encontrada';
import { Panel } from './pantallas/panel';
import { Perfil } from './pantallas/perfil';
import { Recuperar } from './pantallas/recuperar';
import { Registro } from './pantallas/registro';

/** Pantallas con el esqueleto de la app (encabezado, menú lateral y pie). */
function pantalla(route: string): ReactNode {
  if (route.startsWith('/clientes/')) return <Cliente id={route.slice('/clientes/'.length)} />;
  switch (route) {
    case '/':
      return <Inicio />;
    case '/formularios/registro':
      return <Registro />;
    case '/formularios/perfil':
      return <Perfil />;
    case '/formularios/checkout':
      return <Checkout />;
    case '/formularios/busqueda':
      return <Busqueda />;
    case '/formularios/ajustes':
      return <Ajustes />;
    case '/panel':
      return <Panel />;
    case '/estados':
      return <Estados />;
    case '/faltantes':
      return <Faltantes />;
    default:
      return <NoEncontrada />;
  }
}

export function App() {
  const route = useHashRoute();

  // Las pantallas de acceso van sin el esqueleto, como en una app real
  if (route === '/login') return <Login />;
  if (route === '/recuperar') return <Recuperar />;

  return (
    <AppShell
      header={<Header brand={<Marca />} actions={<PreferenciasControles />} sticky />}
      sidebar={<MenuLateral route={route} />}
      footer={<Pie />}
    >
      {/* key: cada pantalla empieza de cero al navegar */}
      <div key={route}>{pantalla(route)}</div>
    </AppShell>
  );
}

function MenuLateral({ route }: { route: string }) {
  const enlace = (path: string, texto: string, icon?: ReactNode) => (
    <SideNavLink href={to(path)} current={route === path} icon={icon}>
      {texto}
    </SideNavLink>
  );
  return (
    <SideNav aria-label="Pantallas de la demo">
      {enlace('/', 'Inicio', <IconHome />)}
      <SideNavGroup label="Formularios" icon={<IconFile />}>
        {enlace('/formularios/registro', 'Registro')}
        {enlace('/formularios/perfil', 'Perfil')}
        {enlace('/formularios/checkout', 'Checkout por pasos')}
        {enlace('/formularios/busqueda', 'Búsqueda y filtros')}
        {enlace('/formularios/ajustes', 'Ajustes')}
      </SideNavGroup>
      <SideNavGroup label="Datos" icon={<IconUser />}>
        {enlace('/panel', 'Panel de clientes')}
        <SideNavLink href={to('/clientes/c-1042')} current={route.startsWith('/clientes/')}>
          Ficha de cliente
        </SideNavLink>
      </SideNavGroup>
      <SideNavGroup label="Acceso" icon={<IconLock />}>
        {enlace('/login', 'Inicio de sesión')}
        {enlace('/recuperar', 'Recuperar contraseña')}
      </SideNavGroup>
      {enlace('/estados', 'Estados de pantalla')}
      {enlace('/faltantes', 'Componentes faltantes', <IconTriangleAlert />)}
    </SideNav>
  );
}

function Pie() {
  return (
    <Footer
      brand={
        <Text tone="muted" variant="body-sm">
          Demo del UI kit accesible <strong>@frantsiles</strong>, armada solo con los paquetes
          publicados en npm.
        </Text>
      }
      legal={<Text variant="caption" tone="muted">MIT · Datos inventados</Text>}
    >
      <FooterSection title="Kit">
        <FooterLink href="https://frantsiles.github.io/react-ui-kit/" external>
          Documentación (Storybook)
        </FooterLink>
        <FooterLink href="https://www.npmjs.com/package/@frantsiles/components" external>
          Paquete en npm
        </FooterLink>
      </FooterSection>
      <FooterSection title="Código">
        <FooterLink href="https://github.com/frantsiles/react-ui-kit" external>
          Repositorio del kit
        </FooterLink>
        <FooterLink href="https://github.com/frantsiles/react-ui-kit-demo" external>
          Repositorio de la demo
        </FooterLink>
      </FooterSection>
    </Footer>
  );
}
