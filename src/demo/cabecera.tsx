import { Button, Field, NativeSelect, Popover, PopoverTrigger, Stack } from '@frantsiles/components';
import { focusRing } from '@frantsiles/core';
import { IconChevronDown, IconSettings } from '@frantsiles/icons';
import { usePreferencias, type Idioma, type Tema } from './preferencias';
import { to } from './router';

/** Nombre de la demo, enlace al inicio. */
export function Marca() {
  return (
    <a
      href={to('/')}
      className={`${focusRing} rounded-sm font-ui-semibold text-ui-fg no-underline`}
    >
      UI kit <span className="text-ui-primary">@frantsiles</span>
    </a>
  );
}

/**
 * Tema e idioma: cambian toda la demo, igual que en una app real. En un
 * Popover para que entren también en el encabezado de un teléfono.
 */
export function PreferenciasControles() {
  const { tema, setTema, idioma, setIdioma } = usePreferencias();
  return (
    <PopoverTrigger>
      <Button size="sm" variant="outline" startIcon={<IconSettings />} endIcon={<IconChevronDown />}>
        Preferencias
      </Button>
      <Popover title="Preferencias" placement="bottom end">
        <Stack gap="md" className="w-56">
          <Field label="Tema" size="sm">
            <NativeSelect value={tema} onChange={(event) => setTema(event.target.value as Tema)}>
              <option value="light">Claro</option>
              <option value="dark">Oscuro</option>
              <option value="high-contrast">Alto contraste</option>
            </NativeSelect>
          </Field>
          <Field label="Idioma de los componentes" size="sm" description="Textos internos: botones, avisos, calendario.">
            <NativeSelect value={idioma} onChange={(event) => setIdioma(event.target.value as Idioma)}>
              <option value="es">Español</option>
              <option value="en">English</option>
            </NativeSelect>
          </Field>
        </Stack>
      </Popover>
    </PopoverTrigger>
  );
}
