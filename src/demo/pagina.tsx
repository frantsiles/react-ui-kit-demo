import { BreadcrumbItem, Breadcrumbs, Container, PageHeader, Stack } from '@frantsiles/components';
import { useEffect, type ReactNode } from 'react';
import { to } from './router';

interface PaginaProps {
  titulo: string;
  descripcion?: ReactNode;
  /** Ruta de navegación sin "Inicio" ni la página actual. */
  ruta?: { texto: string; path: string }[];
  acciones?: ReactNode;
  ancho?: 'md' | 'lg' | 'xl';
  children: ReactNode;
}

/** Estructura común de las pantallas: título de la pestaña, PageHeader y contenido. */
export function Pagina({ titulo, descripcion, ruta = [], acciones, ancho = 'lg', children }: PaginaProps) {
  useEffect(() => {
    document.title = `${titulo} · Demo UI kit @frantsiles`;
  }, [titulo]);

  return (
    <Container width={ancho} className="py-ui-xl">
      <Stack gap="xl">
        <PageHeader
          title={titulo}
          description={descripcion}
          actions={acciones}
          breadcrumbs={
            <Breadcrumbs>
              <BreadcrumbItem href={to('/')}>Inicio</BreadcrumbItem>
              {ruta.map((paso) => (
                <BreadcrumbItem key={paso.path} href={to(paso.path)}>
                  {paso.texto}
                </BreadcrumbItem>
              ))}
              <BreadcrumbItem>{titulo}</BreadcrumbItem>
            </Breadcrumbs>
          }
        />
        {children}
      </Stack>
    </Container>
  );
}
