import { Alert, Link, Stack } from '@frantsiles/components';
import { useEffect, useRef } from 'react';

/** Mensaje de error por campo (`id` del control → mensaje). */
export type Errores = Record<string, string>;

/** Lee un campo de texto de un FormData. */
export const texto = (datos: FormData, nombre: string) => String(datos.get(nombre) ?? '').trim();

export const correoValido = (correo: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

/**
 * Enfoca el control de un campo. `DatePicker` pone el id del Field en un
 * grupo que no recibe el foco: en ese caso, va a su primera parte enfocable.
 */
export function enfocarCampo(id: string) {
  const campo = document.getElementById(id);
  if (!campo) return;
  campo.focus();
  if (document.activeElement !== campo) {
    campo.querySelector<HTMLElement>('input, button, [tabindex]:not([tabindex="-1"])')?.focus();
  }
}

interface ResumenErroresProps {
  errores: Errores;
  /** Etiqueta de cada campo, para los enlaces ("Correo: Ingresa…"). */
  etiquetas: Record<string, string>;
  /** Cambia en cada envío fallido: el resumen recibe el foco. */
  intento: number;
}

/**
 * Resumen de errores arriba del formulario (patrón GOV.UK): recibe el foco al
 * enviar y enlaza a cada campo. Es lo que haría un `ErrorSummary` del kit.
 */
export function ResumenErrores({ errores, etiquetas, intento }: ResumenErroresProps) {
  const ref = useRef<HTMLDivElement>(null);
  const ids = Object.keys(errores);

  useEffect(() => {
    if (intento > 0) ref.current?.focus();
  }, [intento]);

  if (ids.length === 0) return null;
  return (
    <Alert
      ref={ref}
      tabIndex={-1}
      tone="danger"
      title={ids.length === 1 ? 'Hay 1 error en el formulario' : `Hay ${ids.length} errores en el formulario`}
    >
      <Stack as="ul" gap="xs" className="list-disc ps-ui-lg">
        {ids.map((id) => (
          <li key={id}>
            {/* La navegación de la demo usa el hash: se enfoca el campo sin cambiar la URL */}
            <Link
              href={`#${id}`}
              onClick={(event) => {
                event.preventDefault();
                enfocarCampo(id);
              }}
            >
              {etiquetas[id] ?? id}: {errores[id]}
            </Link>
          </li>
        ))}
      </Stack>
    </Alert>
  );
}
