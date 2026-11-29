import { Alert, Button, Checkbox, Field, Inline, Input, Link, PasswordInput, Stack, Text, toast } from '@frantsiles/components';
import { useRef, useState, type FormEvent } from 'react';
import { Acceso } from '../demo/acceso';
import { esperar } from '../demo/datos';
import { correoValido, texto, type Errores } from '../demo/formulario';
import { navigate, to } from '../demo/router';

export function Login() {
  const [errores, setErrores] = useState<Errores>({});
  const [rechazado, setRechazado] = useState(false);
  const [entrando, setEntrando] = useState(false);
  const aviso = useRef<HTMLDivElement>(null);

  async function entrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const datos = new FormData(form);
    const correo = texto(datos, 'correo');
    const clave = String(datos.get('clave') ?? '');
    const nuevos: Errores = {};
    if (!correoValido(correo)) nuevos['correo'] = 'Escribe un correo como nombre@dominio.com';
    if (!clave) nuevos['clave'] = 'Escribe tu contraseña';
    setErrores(nuevos);
    setRechazado(false);
    const primero = Object.keys(nuevos)[0];
    if (primero) {
      form.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
      return;
    }
    setEntrando(true);
    await esperar(1000);
    setEntrando(false);
    // Demo: cualquier contraseña de 8 o más caracteres "funciona"
    if (clave.length < 8) {
      setRechazado(true);
      requestAnimationFrame(() => aviso.current?.focus());
      return;
    }
    toast({ title: 'Sesión iniciada', description: correo, tone: 'success' });
    navigate('/panel');
  }

  return (
    <Acceso titulo="Iniciar sesión" descripcion="Demo: cualquier correo y una contraseña de 8 caracteres o más.">
      {rechazado && (
        <Alert ref={aviso} tabIndex={-1} tone="danger" title="El correo o la contraseña no coinciden">
          Revisa los datos e inténtalo de nuevo. Si no la recuerdas, puedes{' '}
          <Link href={to('/recuperar')}>recuperar tu contraseña</Link>.
        </Alert>
      )}
      <form onSubmit={entrar} noValidate aria-label="Iniciar sesión">
        <Stack gap="md">
          <Field label="Correo electrónico" required error={errores['correo']}>
            <Input name="correo" type="email" autoComplete="username" inputMode="email" />
          </Field>
          <Field label="Contraseña" required error={errores['clave']}>
            <PasswordInput name="clave" autoComplete="current-password" />
          </Field>
          <Inline justify="between" align="center">
            <Checkbox name="recordar" size="sm">Recordarme</Checkbox>
            <Text variant="body-sm" as="span">
              <Link href={to('/recuperar')}>¿Olvidaste tu contraseña?</Link>
            </Text>
          </Inline>
          <Button type="submit" loading={entrando} className="w-full">
            Iniciar sesión
          </Button>
        </Stack>
      </form>
      <Text variant="body-sm" tone="muted" className="text-center">
        ¿No tienes cuenta? <Link href={to('/formularios/registro')}>Regístrate</Link>
      </Text>
    </Acceso>
  );
}
