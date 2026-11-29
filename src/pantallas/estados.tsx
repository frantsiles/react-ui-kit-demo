import {
  Alert,
  Button,
  Card,
  CardBody,
  CardHeader,
  Grid,
  Heading,
  Inline,
  Popover,
  PopoverTrigger,
  Radio,
  RadioGroup,
  Skeleton,
  Spinner,
  Stack,
  Text,
  Tooltip,
  IconButton,
  toast,
  type Tone,
} from '@frantsiles/components';
import { IconFolder, IconInfo, IconLock } from '@frantsiles/icons';
import { useEffect, useState } from 'react';
import { clientes, esperar } from '../demo/datos';
import { Faltante } from '../demo/faltante';
import { Pagina } from '../demo/pagina';

type Estado = 'cargando' | 'listo' | 'vacio' | 'error' | 'permiso';

export function Estados() {
  const [estado, setEstado] = useState<Estado>('cargando');
  const [intentos, setIntentos] = useState(0);

  // "Cargando" pasa solo a "Listo", como una petición real
  useEffect(() => {
    if (estado !== 'cargando') return;
    let vigente = true;
    void esperar(2000).then(() => vigente && setEstado('listo'));
    return () => {
      vigente = false;
    };
  }, [estado, intentos]);

  const recargar = () => {
    setEstado('cargando');
    setIntentos((n) => n + 1);
  };

  return (
    <Pagina
      titulo="Estados de pantalla"
      descripcion="La misma lista en cada estado: cargando, con datos, vacía, con error y sin permisos. Más avisos y notificaciones."
    >
      <RadioGroup label="Simular estado" value={estado} onChange={(v) => setEstado(v as Estado)} orientation="horizontal">
        <Radio value="cargando">Cargando</Radio>
        <Radio value="listo">Con datos</Radio>
        <Radio value="vacio">Vacío</Radio>
        <Radio value="error">Error</Radio>
        <Radio value="permiso">Sin permisos</Radio>
      </RadioGroup>

      <Card as="section" aria-labelledby="titulo-proyectos">
        <CardBody>
          <Stack gap="md">
            <Inline justify="between" align="center">
              <Heading level={2} size="sm" id="titulo-proyectos">Proyectos recientes</Heading>
              <Button size="sm" variant="ghost" onClick={recargar} disabled={estado === 'cargando'}>Recargar</Button>
            </Inline>
            {/* Región viva: anuncia el cambio de estado sin mover el foco */}
            <div role="status" aria-live="polite" className="sr-only">
              {estado === 'cargando' ? 'Cargando proyectos' : estado === 'listo' ? 'Proyectos cargados' : ''}
            </div>

            {estado === 'cargando' && (
              <Stack gap="md" aria-hidden="true">
                {[1, 2, 3].map((n) => (
                  <Inline key={n} gap="md" align="center" wrap={false}>
                    <Skeleton shape="circle" className="size-10" />
                    <Skeleton shape="text" lines={2} className="grow" />
                  </Inline>
                ))}
              </Stack>
            )}

            {estado === 'listo' && (
              <Stack as="ul" gap="sm">
                {clientes.slice(0, 4).map((c) => (
                  <li key={c.id}>
                    <Text weight="medium">Portal de {c.nombre.split(' ')[0]}</Text>
                    <Text variant="body-sm" tone="muted">{c.provincia} · plan {c.plan}</Text>
                  </li>
                ))}
              </Stack>
            )}

            {estado === 'vacio' && (
              <Stack gap="sm" align="center" className="py-ui-xl text-center">
                <IconFolder className="size-8 text-ui-fg-muted" />
                <Heading level={3} size="sm">Todavía no hay proyectos</Heading>
                <Text tone="muted">Crea el primero para empezar a organizar el trabajo.</Text>
                <Button size="sm" onClick={() => toast({ title: 'Proyecto creado', tone: 'success' })}>Crear proyecto</Button>
              </Stack>
            )}

            {estado === 'error' && (
              <Alert tone="danger" title="No pudimos cargar los proyectos"
                actions={<Button size="sm" variant="outline" onClick={recargar}>Reintentar</Button>}>
                Revisa tu conexión. Si sigue fallando, avísanos (código 503).
              </Alert>
            )}

            {estado === 'permiso' && (
              <Stack gap="sm" align="center" className="py-ui-xl text-center">
                <IconLock className="size-8 text-ui-fg-muted" />
                <Heading level={3} size="sm">No tienes acceso a esta sección</Heading>
                <Text tone="muted">Pídele acceso a la persona que administra tu equipo.</Text>
              </Stack>
            )}
          </Stack>
        </CardBody>
      </Card>
      <Faltante id="emptyState" />

      <Grid columns={{ base: 1, md: 2 }} gap="lg">
        <Card as="section">
          <CardHeader title="Avisos en la página" headingLevel={2} />
          <CardBody>
            <Stack gap="sm">
              <Alert tone="primary" title="Mantenimiento el domingo">De 2 a 4 a. m. el servicio puede fallar.</Alert>
              <Alert tone="success" title="Pago recibido" />
              <Alert tone="warning" title="Tu plan vence en 3 días" />
              <Alert tone="danger" title="La tarjeta fue rechazada" />
            </Stack>
          </CardBody>
        </Card>
        <Card as="section">
          <CardHeader title="Notificaciones y ayudas" headingLevel={2} />
          <CardBody>
            <Stack gap="md" align="start">
              <Inline gap="sm">
                {(['neutral', 'primary', 'success', 'warning', 'danger'] as Tone[]).map((tono) => (
                  <Button key={tono} size="sm" variant="outline"
                    onClick={() => toast({ title: `Notificación ${tono}`, tone: tono, description: 'Se cierra sola en unos segundos.' })}>
                    {tono}
                  </Button>
                ))}
              </Inline>
              <Button size="sm" onClick={() => toast({ title: 'Archivo eliminado', action: { label: 'Deshacer', onAction: () => toast({ title: 'Archivo restaurado', tone: 'success' }) } })}>
                Notificación con acción
              </Button>
              <Inline gap="sm" align="center">
                <Spinner size="sm" />
                <Text variant="body-sm">Indicador de carga</Text>
              </Inline>
              <Inline gap="sm" align="center">
                <Tooltip content="Se actualiza cada 5 minutos">
                  <IconButton label="Sobre la actualización"><IconInfo /></IconButton>
                </Tooltip>
                <PopoverTrigger>
                  <Button size="sm" variant="outline">¿Qué es esto?</Button>
                  <Popover title="Estados de pantalla">
                    <Text variant="body-sm">Toda lista necesita los cinco: cargando, con datos, vacía, con error y sin permisos.</Text>
                  </Popover>
                </PopoverTrigger>
              </Inline>
            </Stack>
          </CardBody>
        </Card>
      </Grid>
    </Pagina>
  );
}
