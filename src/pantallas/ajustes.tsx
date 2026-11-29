import {
  Accordion,
  AccordionItem,
  AlertDialog,
  Button,
  Card,
  CardBody,
  CheckboxGroup,
  Checkbox,
  DialogTrigger,
  Divider,
  Field,
  Grid,
  Input,
  PasswordInput,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  toast,
} from '@frantsiles/components';
import { IconLock, IconMail, IconUser } from '@frantsiles/icons';
import { useEffect, useState } from 'react';
import { esperar } from '../demo/datos';
import { Faltante } from '../demo/faltante';
import { Pagina } from '../demo/pagina';
import { usePreferencias, type Tema } from '../demo/preferencias';

/** Un ajuste que se aplica al instante y avisa con un toast. */
const aplicado = (titulo: string) => toast({ title: titulo, tone: 'success' });

export function Ajustes() {
  const { tema, setTema } = usePreferencias();
  const [densidad, setDensidad] = useState(() => document.documentElement.dataset['density'] ?? 'normal');
  const [silencio, setSilencio] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (densidad === 'normal') delete root.dataset['density'];
    else root.dataset['density'] = densidad;
  }, [densidad]);

  return (
    <Pagina
      titulo="Ajustes"
      descripcion="Ajustes que se aplican al instante (interruptores), agrupados en pestañas, y una acción destructiva con confirmación."
    >
      <Tabs defaultValue="apariencia">
        <TabList aria-label="Secciones de ajustes">
          <Tab value="apariencia" icon={<IconUser />}>Apariencia</Tab>
          <Tab value="notificaciones" icon={<IconMail />}>Notificaciones</Tab>
          <Tab value="seguridad" icon={<IconLock />}>Seguridad</Tab>
        </TabList>

        <TabPanel value="apariencia">
          <Card>
            <CardBody>
              <Stack gap="lg">
                <RadioGroup label="Tema" value={tema} onChange={(v) => setTema(v as Tema)}
                  description="También se puede cambiar en «Preferencias», en el encabezado.">
                  <Radio value="light">Claro</Radio>
                  <Radio value="dark">Oscuro</Radio>
                  <Radio value="high-contrast" description="Bordes y textos con el máximo contraste.">Alto contraste</Radio>
                </RadioGroup>
                <RadioGroup label="Densidad" value={densidad} onChange={setDensidad} orientation="horizontal"
                  description="Cambia el alto de los controles de toda la demo.">
                  <Radio value="compact">Compacta</Radio>
                  <Radio value="normal">Normal</Radio>
                  <Radio value="comfortable">Amplia</Radio>
                </RadioGroup>
              </Stack>
            </CardBody>
          </Card>
        </TabPanel>

        <TabPanel value="notificaciones">
          <Card>
            <CardBody>
              <Stack gap="lg">
                <Switch defaultChecked onChange={(e) => aplicado(e.target.checked ? 'Correos activados' : 'Correos desactivados')}
                  description="Resumen diario de la actividad de tu equipo.">
                  Correos de actividad
                </Switch>
                <Switch onChange={(e) => aplicado(e.target.checked ? 'Notificaciones push activadas' : 'Notificaciones push desactivadas')}>
                  Notificaciones push
                </Switch>
                <CheckboxGroup label="Avisarme cuando…" defaultValue={['mencion', 'asignacion']}>
                  <Checkbox value="mencion">Me mencionan</Checkbox>
                  <Checkbox value="asignacion">Me asignan una tarea</Checkbox>
                  <Checkbox value="comentario">Comentan algo mío</Checkbox>
                </CheckboxGroup>
                <Divider />
                <Switch checked={silencio} onChange={(e) => setSilencio(e.target.checked)}
                  description="Sin avisos fuera de tu horario.">
                  Horario de silencio
                </Switch>
                {silencio && (
                  <Grid columns={{ base: 1, sm: 2 }} gap="md">
                    <Field label="Desde">
                      <Input type="time" defaultValue="20:00" />
                    </Field>
                    <Field label="Hasta">
                      <Input type="time" defaultValue="07:00" />
                    </Field>
                  </Grid>
                )}
                <Faltante id="timeField" />
              </Stack>
            </CardBody>
          </Card>
        </TabPanel>

        <TabPanel value="seguridad">
          <Stack gap="lg">
            <Accordion defaultValue={['clave']}>
              <AccordionItem value="clave" title="Cambiar contraseña" headingLevel={2}>
                <CambiarClave />
              </AccordionItem>
              <AccordionItem value="sesiones" title="Sesiones abiertas" headingLevel={2}>
                <Stack gap="sm">
                  <Text>Chrome en Linux · San José · ahora</Text>
                  <Text>Safari en iPhone · Heredia · hace 2 días</Text>
                  <div>
                    <Button size="sm" variant="outline" onClick={() => aplicado('Se cerraron las otras sesiones')}>
                      Cerrar las otras sesiones
                    </Button>
                  </div>
                </Stack>
              </AccordionItem>
            </Accordion>
            <Card variant="subtle">
              <CardBody>
                <Stack gap="sm" align="start">
                  <Text weight="semibold">Eliminar la cuenta</Text>
                  <Text tone="muted">Se borran tus datos y no se pueden recuperar.</Text>
                  <DialogTrigger>
                    <Button tone="danger" variant="outline">Eliminar mi cuenta</Button>
                    <AlertDialog
                      title="¿Eliminar tu cuenta?"
                      confirmLabel="Eliminar cuenta"
                      onConfirm={async () => {
                        await esperar(1000);
                        toast({ title: 'Es una demo: la cuenta sigue aquí', tone: 'primary' });
                      }}
                    >
                      Se borran tu perfil, tus archivos y tu historial. No se puede deshacer.
                    </AlertDialog>
                  </DialogTrigger>
                </Stack>
              </CardBody>
            </Card>
          </Stack>
        </TabPanel>
      </Tabs>
    </Pagina>
  );
}

function CambiarClave() {
  const [error, setError] = useState<string | undefined>();
  const [guardando, setGuardando] = useState(false);
  return (
    <form
      aria-label="Cambiar contraseña"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const datos = new FormData(form);
        const nueva = String(datos.get('nueva') ?? '');
        if (nueva.length < 8) {
          setError('Usa al menos 8 caracteres');
          form.querySelector<HTMLInputElement>('[name="nueva"]')?.focus();
          return;
        }
        setError(undefined);
        setGuardando(true);
        await esperar(900);
        setGuardando(false);
        form.reset();
        aplicado('Contraseña cambiada');
      }}
    >
      <Stack gap="md">
        <Field label="Contraseña actual" required>
          <PasswordInput name="actual" autoComplete="current-password" />
        </Field>
        <Field label="Contraseña nueva" required description="Mínimo 8 caracteres." error={error}>
          <PasswordInput name="nueva" autoComplete="new-password" />
        </Field>
        <div>
          <Button type="submit" loading={guardando}>Cambiar contraseña</Button>
        </div>
      </Stack>
    </form>
  );
}
