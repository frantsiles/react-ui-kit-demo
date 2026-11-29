import {
  Alert,
  Button,
  Card,
  CardBody,
  Checkbox,
  Combobox,
  DatePicker,
  Field,
  Grid,
  Input,
  InputGroup,
  ListBoxItem,
  Meter,
  NativeSelect,
  PasswordInput,
  Stack,
  Switch,
  toast,
} from '@frantsiles/components';
import { useState, type FormEvent } from 'react';
import { esperar, paises } from '../demo/datos';
import { correoValido, ResumenErrores, texto, type Errores } from '../demo/formulario';
import { Pagina } from '../demo/pagina';

const etiquetas: Record<string, string> = {
  nombre: 'Nombre completo',
  correo: 'Correo electrónico',
  telefono: 'Teléfono',
  pais: 'País',
  nacimiento: 'Fecha de nacimiento',
  clave: 'Contraseña',
  confirmacion: 'Repite la contraseña',
  terminos: 'Términos',
};

/** Fortaleza aproximada (0 a 5), para el medidor. */
function fortaleza(clave: string): { puntos: number; texto: string; tono: 'danger' | 'warning' | 'success' } {
  const puntos =
    (clave.length >= 12 ? 2 : clave.length >= 8 ? 1 : 0) +
    (/[A-Z]/.test(clave) && /[a-z]/.test(clave) ? 1 : 0) +
    (/\d/.test(clave) ? 1 : 0) +
    (/[^A-Za-z0-9]/.test(clave) ? 1 : 0);
  if (puntos >= 4) return { puntos, texto: 'Segura', tono: 'success' };
  if (puntos >= 2) return { puntos, texto: 'Aceptable', tono: 'warning' };
  return { puntos, texto: 'Débil', tono: 'danger' };
}

const hoy = new Date().toISOString().slice(0, 10);

export function Registro() {
  const [errores, setErrores] = useState<Errores>({});
  const [intento, setIntento] = useState(0);
  const [pais, setPais] = useState<string | null>('CR');
  const [nacimiento, setNacimiento] = useState<string | null>(null);
  const [clave, setClave] = useState('');
  const [codigo, setCodigo] = useState('+506');
  const [enviando, setEnviando] = useState(false);
  const [listo, setListo] = useState<string | null>(null);

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    const nuevos: Errores = {};
    if (!texto(datos, 'nombre')) nuevos['nombre'] = 'Escribe tu nombre y apellido';
    const correo = texto(datos, 'correo');
    if (!correo) nuevos['correo'] = 'Escribe tu correo';
    else if (!correoValido(correo)) nuevos['correo'] = 'Escribe un correo como nombre@dominio.com';
    if (texto(datos, 'telefono') && !/^[\d\s-]{8,}$/.test(texto(datos, 'telefono')))
      nuevos['telefono'] = 'Escribe solo números, al menos 8';
    if (!pais) nuevos['pais'] = 'Elige un país de la lista';
    if (!nacimiento) nuevos['nacimiento'] = 'Escribe tu fecha de nacimiento';
    if (clave.length < 8) nuevos['clave'] = 'Usa al menos 8 caracteres';
    if (texto(datos, 'confirmacion') !== clave) nuevos['confirmacion'] = 'Las contraseñas no coinciden';
    if (!datos.get('terminos')) nuevos['terminos'] = 'Acepta los términos para crear la cuenta';

    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) {
      setIntento((n) => n + 1);
      return;
    }
    setEnviando(true);
    await esperar(1200);
    setEnviando(false);
    setListo(texto(datos, 'nombre'));
    toast({ title: 'Cuenta creada', description: `Te enviamos un correo a ${correo}.`, tone: 'success' });
  }

  if (listo) {
    return (
      <Pagina titulo="Registro" ancho="md">
        <Alert tone="success" title={`¡Listo, ${listo}!`} role="status"
          actions={<Button size="sm" variant="outline" onClick={() => setListo(null)}>Registrar otra cuenta</Button>}>
          Tu cuenta quedó creada. Revisa tu correo para confirmarla.
        </Alert>
      </Pagina>
    );
  }

  const medidor = fortaleza(clave);
  return (
    <Pagina
      titulo="Registro"
      descripcion="Validación al enviar, resumen de errores con enlaces, foco en el primer problema y campos con su ayuda."
      ancho="md"
    >
      <ResumenErrores errores={errores} etiquetas={etiquetas} intento={intento} />
      <Card>
        <CardBody>
          <form noValidate onSubmit={enviar} aria-label="Crear cuenta">
          <Stack gap="lg">
            <Field label={etiquetas['nombre']} id="nombre" required error={errores['nombre']}>
              <Input name="nombre" autoComplete="name" />
            </Field>
            <Field
              label={etiquetas['correo']}
              id="correo"
              required
              description="Lo usamos para enviarte el enlace de confirmación."
              error={errores['correo']}
            >
              <Input name="correo" type="email" autoComplete="email" inputMode="email" />
            </Field>
            <Grid columns={{ base: 1, sm: 2 }} gap="md">
              <Field label="Código de país" optional>
                <NativeSelect name="codigo" value={codigo} onChange={(e) => setCodigo(e.target.value)} autoComplete="tel-country-code">
                  <option value="+506">Costa Rica (+506)</option>
                  <option value="+507">Panamá (+507)</option>
                  <option value="+52">México (+52)</option>
                  <option value="+34">España (+34)</option>
                </NativeSelect>
              </Field>
              <Field label={etiquetas['telefono']} id="telefono" optional error={errores['telefono']}>
                <InputGroup start={codigo}>
                  <Input name="telefono" type="tel" autoComplete="tel-national" inputMode="tel" />
                </InputGroup>
              </Field>
            </Grid>
            <Field label={etiquetas['pais']} id="pais" required error={errores['pais']}>
              <Combobox value={pais} onChange={setPais} name="pais" openOn="focus">
                {paises.map((p) => (
                  <ListBoxItem key={p.codigo} value={p.codigo}>
                    {p.nombre}
                  </ListBoxItem>
                ))}
              </Combobox>
            </Field>
            <Field
              label={etiquetas['nacimiento']}
              id="nacimiento"
              required
              description="Tienes que ser mayor de edad."
              error={errores['nacimiento']}
            >
              <DatePicker value={nacimiento} onChange={setNacimiento} max={hoy} name="nacimiento" />
            </Field>
            <Field
              label={etiquetas['clave']}
              id="clave"
              required
              description="Mínimo 8 caracteres."
              error={errores['clave']}
            >
              <PasswordInput
                name="clave"
                autoComplete="new-password"
                value={clave}
                onChange={(event) => setClave(event.target.value)}
              />
            </Field>
            <Meter
              label="Fortaleza de la contraseña"
              value={clave ? medidor.puntos : 0}
              max={5}
              valueLabel={clave ? medidor.texto : 'Sin escribir'}
              tone={clave ? medidor.tono : 'neutral'}
              size="sm"
            />
            <Field label={etiquetas['confirmacion']} id="confirmacion" required error={errores['confirmacion']}>
              <PasswordInput name="confirmacion" autoComplete="new-password" />
            </Field>
            <Checkbox name="terminos" id="terminos" error={errores['terminos']}>
              Acepto los términos y la política de privacidad
            </Checkbox>
            <Switch name="boletin" defaultChecked description="Una vez al mes, sin spam.">
              Recibir novedades por correo
            </Switch>
            <div>
              <Button type="submit" loading={enviando}>
                Crear cuenta
              </Button>
            </div>
          </Stack>
          </form>
        </CardBody>
      </Card>
    </Pagina>
  );
}
