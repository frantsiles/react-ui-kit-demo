import { Alert, Button, Field, Input, Link, PasswordInput, Stack, Text } from '@frantsiles/components';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Acceso } from '../demo/acceso';
import { esperar } from '../demo/datos';
import { correoValido, texto } from '../demo/formulario';
import { to } from '../demo/router';

type Paso = 'correo' | 'codigo' | 'clave' | 'listo';

const titulos: Record<Paso, { titulo: string; descripcion: string }> = {
  correo: { titulo: 'Recuperar contraseña', descripcion: 'Te enviaremos un código a tu correo.' },
  codigo: { titulo: 'Revisa tu correo', descripcion: 'Escribe el código de 6 dígitos. Demo: cualquier código sirve.' },
  clave: { titulo: 'Nueva contraseña', descripcion: 'Elige una que no uses en otros sitios.' },
  listo: { titulo: 'Contraseña cambiada', descripcion: 'Ya puedes iniciar sesión con la nueva.' },
};

export function Recuperar() {
  const [paso, setPaso] = useState<Paso>('correo');
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [cargando, setCargando] = useState(false);
  const campo = useRef<HTMLInputElement>(null);

  // Cada paso empieza con el foco en su campo
  useEffect(() => {
    if (paso !== 'correo') campo.current?.focus();
  }, [paso]);

  async function continuar(event: FormEvent<HTMLFormElement>, validar: (datos: FormData) => string | undefined, siguiente: Paso) {
    event.preventDefault();
    const mensaje = validar(new FormData(event.currentTarget));
    setError(mensaje);
    if (mensaje) {
      campo.current?.focus();
      return;
    }
    setCargando(true);
    await esperar(800);
    setCargando(false);
    setPaso(siguiente);
  }

  const { titulo, descripcion } = titulos[paso];
  return (
    <Acceso titulo={titulo} descripcion={descripcion}>
      {paso === 'correo' && (
        <form noValidate aria-label="Recuperar contraseña" onSubmit={(e) => continuar(e, (datos) => {
          const valor = texto(datos, 'correo');
          setCorreo(valor);
          return correoValido(valor) ? undefined : 'Escribe un correo como nombre@dominio.com';
        }, 'codigo')}>
          <Stack gap="md">
            <Field label="Correo electrónico" required error={error}>
              <Input ref={campo} name="correo" type="email" autoComplete="email" inputMode="email" />
            </Field>
            <Button type="submit" loading={cargando}>Enviar código</Button>
          </Stack>
        </form>
      )}

      {paso === 'codigo' && (
        <form noValidate aria-label="Código de verificación" onSubmit={(e) => continuar(e, (datos) =>
          /^\d{6}$/.test(texto(datos, 'codigo')) ? undefined : 'Escribe los 6 dígitos del código', 'clave')}>
          <Stack gap="md">
            <Text variant="body-sm">Lo enviamos a <strong>{correo}</strong>.</Text>
            {/* Un solo campo (no seis casillas): el sistema autocompleta el código */}
            <Field label="Código" required error={error} description="Vence en 10 minutos.">
              <Input ref={campo} name="codigo" inputMode="numeric" autoComplete="one-time-code" maxLength={6}
                className="max-w-40" inputClassName="tracking-[0.4em] font-ui-mono" />
            </Field>
            <Button type="submit" loading={cargando}>Verificar</Button>
            <Button variant="ghost" onClick={() => { setPaso('correo'); setError(undefined); }}>Usar otro correo</Button>
          </Stack>
        </form>
      )}

      {paso === 'clave' && (
        <form noValidate aria-label="Nueva contraseña" onSubmit={(e) => continuar(e, (datos) =>
          String(datos.get('clave') ?? '').length >= 8 ? undefined : 'Usa al menos 8 caracteres', 'listo')}>
          <Stack gap="md">
            <Field label="Contraseña nueva" required description="Mínimo 8 caracteres." error={error}>
              <PasswordInput ref={campo} name="clave" autoComplete="new-password" />
            </Field>
            <Button type="submit" loading={cargando}>Guardar contraseña</Button>
          </Stack>
        </form>
      )}

      {paso === 'listo' && (
        <Alert tone="success" role="status" title="Listo">
          Tu contraseña quedó cambiada. <Link href={to('/login')}>Iniciar sesión</Link>
        </Alert>
      )}
    </Acceso>
  );
}
