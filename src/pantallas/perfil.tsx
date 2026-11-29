import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Disclosure,
  Field,
  FileUpload,
  Grid,
  Inline,
  Input,
  ListBoxItem,
  Multiselect,
  ProgressBar,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Text,
  Textarea,
  toast,
} from '@frantsiles/components';
import { useMemo, useState, type FormEvent } from 'react';
import { esperar, provinciasCR } from '../demo/datos';
import { Pagina } from '../demo/pagina';

const maxBio = 280;
const idiomas = ['Español', 'Inglés', 'Portugués', 'Francés', 'Alemán', 'Italiano', 'Japonés'];

export function Perfil() {
  const [nombre, setNombre] = useState('María Fernández');
  const [bio, setBio] = useState('Diseñadora de producto. Me interesan la accesibilidad y los sistemas de diseño.');
  const [provincia, setProvincia] = useState<string | null>('Heredia');
  const [habla, setHabla] = useState<string[]>(['Español', 'Inglés']);
  const [foto, setFoto] = useState<File[]>([]);
  const [errorFoto, setErrorFoto] = useState<string | undefined>();
  const [guardando, setGuardando] = useState(false);

  // La URL de la foto elegida, para la vista previa del Avatar
  const fotoUrl = useMemo(() => (foto[0] ? URL.createObjectURL(foto[0]) : undefined), [foto]);

  const completos = [nombre, bio, provincia, habla.length > 0, foto.length > 0].filter(Boolean).length;
  const porcentaje = Math.round((completos / 5) * 100);

  async function guardar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGuardando(true);
    await esperar(900);
    setGuardando(false);
    toast({ title: 'Perfil guardado', tone: 'success' });
  }

  return (
    <Pagina
      titulo="Perfil"
      descripcion="Edición de datos con foto, contador de caracteres, selección múltiple y opciones avanzadas plegadas."
    >
      <form onSubmit={guardar} aria-label="Editar perfil">
        <Stack gap="lg">
          <Card>
            <CardHeader
              title="Datos públicos"
              headingLevel={2}
              description="Lo que ven las demás personas de tu equipo."
            />
            <CardBody>
              <Stack gap="lg">
                <ProgressBar
                  label="Perfil completo"
                  value={porcentaje}
                  tone={porcentaje === 100 ? 'success' : 'primary'}
                  description={porcentaje === 100 ? 'Tu perfil está completo.' : 'Agrega una foto y tus idiomas para completarlo.'}
                />
                <Inline gap="lg" align="center">
                  <Avatar name={nombre || 'Sin nombre'} size="lg" {...(fotoUrl ? { src: fotoUrl } : {})} />
                  <Field
                    label="Foto"
                    optional
                    description="PNG o JPG, hasta 2 MB."
                    error={errorFoto}
                    className="grow"
                  >
                    <FileUpload
                      accept="image/png,image/jpeg"
                      maxSize={2 * 1024 * 1024}
                      value={foto}
                      onChange={(archivos) => {
                        setFoto(archivos);
                        setErrorFoto(undefined);
                      }}
                      onReject={([rechazo]) =>
                        setErrorFoto(
                          rechazo?.reason === 'size'
                            ? 'La foto pesa más de 2 MB: elige una más liviana'
                            : 'Elige una imagen PNG o JPG',
                        )
                      }
                      size="sm"
                    />
                  </Field>
                </Inline>
                <Grid columns={{ base: 1, sm: 2 }} gap="md">
                  <Field label="Nombre visible" required>
                    <Input value={nombre} onChange={(event) => setNombre(event.target.value)} autoComplete="name" />
                  </Field>
                  <Field label="Provincia" optional>
                    <Select value={provincia} onChange={setProvincia}>
                      {provinciasCR.map((p) => (
                        <ListBoxItem key={p} value={p}>
                          {p}
                        </ListBoxItem>
                      ))}
                    </Select>
                  </Field>
                </Grid>
                <Field
                  label="Sobre ti"
                  optional
                  description={`${bio.length} de ${maxBio} caracteres`}
                  error={bio.length > maxBio ? `Sobran ${bio.length - maxBio} caracteres` : undefined}
                >
                  <Textarea rows={3} value={bio} onChange={(event) => setBio(event.target.value)} />
                </Field>
                <Field label="Idiomas que hablas" optional description="Escribe para buscar.">
                  <Multiselect value={habla} onChange={setHabla} openOn="focus">
                    {idiomas.map((idioma) => (
                      <ListBoxItem key={idioma} value={idioma}>
                        {idioma}
                      </ListBoxItem>
                    ))}
                  </Multiselect>
                </Field>
                <Field label="Sitio web" optional description="Con https:// adelante.">
                  <Input type="url" inputMode="url" autoComplete="url" placeholder="https://" />
                </Field>
              </Stack>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Privacidad" headingLevel={2} />
            <CardBody>
              <Stack gap="lg">
                <RadioGroup label="¿Quién puede ver tu perfil?" defaultValue="equipo" name="visibilidad">
                  <Radio value="todos" description="Cualquier persona con el enlace.">Todo el mundo</Radio>
                  <Radio value="equipo" description="Solo las personas de tu organización.">Mi equipo</Radio>
                  <Radio value="nadie">Solo yo</Radio>
                </RadioGroup>
                <Disclosure title="Opciones avanzadas" headingLevel={3}>
                  <Stack gap="md">
                    <Text tone="muted" variant="body-sm">
                      Datos que casi nunca hace falta cambiar.
                    </Text>
                    <Field label="Usuario" description="Aparece en la URL de tu perfil." >
                      <Input defaultValue="mfernandez" autoComplete="username" spellCheck={false} />
                    </Field>
                    <Field label="Zona horaria">
                      <Input defaultValue="America/Costa_Rica" readOnly />
                    </Field>
                  </Stack>
                </Disclosure>
              </Stack>
            </CardBody>
            <CardFooter>
              <Button type="reset" variant="ghost">Descartar cambios</Button>
              <Button type="submit" loading={guardando}>Guardar perfil</Button>
            </CardFooter>
          </Card>
        </Stack>
      </form>
    </Pagina>
  );
}
