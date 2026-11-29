import { ErrorSummary } from '@frantsiles/components';

/** Mensaje de error por campo (`id` del control → mensaje). */
export type Errores = Record<string, string>;

/** Lee un campo de texto de un FormData. */
export const texto = (datos: FormData, nombre: string) => String(datos.get(nombre) ?? '').trim();

export const correoValido = (correo: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

interface ResumenErroresProps {
  errores: Errores;
  /** Etiqueta de cada campo, para los enlaces ("Correo: Ingresa…"). */
  etiquetas: Record<string, string>;
  /** Cambia en cada envío fallido: el resumen se vuelve a montar y recibe el foco. */
  intento: number;
}

/**
 * `ErrorSummary` del kit con las etiquetas de la demo: recibe el foco al
 * enviar y enlaza a cada campo.
 */
export function ResumenErrores({ errores, etiquetas, intento }: ResumenErroresProps) {
  return (
    <ErrorSummary
      key={intento}
      errors={Object.entries(errores).map(([fieldId, mensaje]) => ({
        fieldId,
        message: `${etiquetas[fieldId] ?? fieldId}: ${mensaje}`,
      }))}
    />
  );
}
