import { Card, CardBody, Container, Heading, Inline, Link, Stack, Text } from '@frantsiles/components';
import { useEffect, type ReactNode } from 'react';
import { Marca, PreferenciasControles } from './cabecera';
import { to } from './router';

/** Esqueleto de las pantallas de acceso: sin menú lateral, tarjeta centrada. */
export function Acceso({ titulo, descripcion, children }: { titulo: string; descripcion: ReactNode; children: ReactNode }) {
  useEffect(() => {
    document.title = `${titulo} · Demo UI kit @frantsiles`;
  }, [titulo]);

  return (
    <div className="min-h-dvh bg-ui-surface-muted">
      <header className="border-b border-ui-border bg-ui-surface">
        <Container className="py-ui-sm">
          <Inline justify="between" align="center">
            <Marca />
            <PreferenciasControles />
          </Inline>
        </Container>
      </header>
      <Container as="main" width="sm" className="py-ui-2xl">
        <Stack gap="lg">
          <Card variant="raised">
            <CardBody>
              <Stack gap="lg">
                <Stack gap="xs">
                  <Heading level={1} size="lg">{titulo}</Heading>
                  <Text tone="muted">{descripcion}</Text>
                </Stack>
                {children}
              </Stack>
            </CardBody>
          </Card>
          <Text variant="body-sm" className="text-center">
            <Link href={to('/')}>Volver a la demo</Link>
          </Text>
        </Stack>
      </Container>
    </div>
  );
}
