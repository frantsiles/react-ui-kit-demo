import {
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  DescriptionList,
  DescriptionListItem,
  DialogBody,
  DialogFooter,
  DialogTrigger,
  Drawer,
  Field,
  FileUpload,
  Grid,
  Inline,
  Input,
  ListBoxItem,
  Menu,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  Meter,
  Select,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  TableRowHeader,
  TabList,
  TabPanel,
  Tabs,
  Timeline,
  TimelineItem,
  Tree,
  TreeItem,
  toast,
} from '@frantsiles/components';
import { IconChevronDown, IconFile, IconFolder, IconMail, IconPencil, IconTriangleAlert } from '@frantsiles/icons';
import { useState, type FormEvent } from 'react';
import { clientes, colones, estadoCliente, fecha, type Cliente as DatosCliente } from '../demo/datos';
import { Pagina } from '../demo/pagina';
import { navigate } from '../demo/router';
import { NoEncontrada } from './no-encontrada';

const facturas = [
  { numero: 'F-2041', fecha: '2026-11-02', monto: 125000, estado: 'Pagada' },
  { numero: 'F-1987', fecha: '2026-10-02', monto: 125000, estado: 'Pagada' },
  { numero: 'F-1930', fecha: '2026-09-02', monto: 98000, estado: 'Vencida' },
  { numero: 'F-1874', fecha: '2026-08-02', monto: 98000, estado: 'Pagada' },
];

const actividad = [
  { quien: 'Ana Rojas', que: 'cambió el plan a Pro', cuando: 'hace 2 horas', tipo: 'cambio' },
  { quien: 'Sistema', que: 'envió la factura F-2041', cuando: 'hace 27 días', tipo: 'factura' },
  { quien: 'Luis Mora', que: 'agregó una nota', detalle: 'Prefiere contacto por correo.', cuando: 'hace 1 mes', tipo: 'nota' },
  { quien: 'Sistema', que: 'marcó la factura F-1930 como vencida', cuando: 'hace 2 meses', tipo: 'alerta' },
] as const;

/** Ícono y color de cada tipo de evento: decorativos, el texto ya lo dice. */
const tipoEvento = {
  cambio: { icono: <IconPencil />, tono: 'primary' },
  factura: { icono: <IconMail />, tono: 'neutral' },
  nota: { icono: <IconFile />, tono: 'neutral' },
  alerta: { icono: <IconTriangleAlert />, tono: 'warning' },
} as const;

export function Cliente({ id }: { id: string }) {
  const original = clientes.find((c) => c.id === id);
  const [cliente, setCliente] = useState<DatosCliente | undefined>(original);
  if (!cliente) return <NoEncontrada />;

  const estado = estadoCliente[cliente.estado];
  return (
    <Pagina
      titulo={cliente.nombre}
      descripcion={`Cliente desde el ${fecha(cliente.alta)} · ${cliente.provincia}`}
      ruta={[{ texto: 'Panel de clientes', path: '/panel' }]}
      acciones={
        <Inline gap="sm">
          <Editar cliente={cliente} onGuardar={setCliente} />
          <MenuTrigger>
            <Button variant="outline" endIcon={<IconChevronDown />}>Más acciones</Button>
            <Menu onAction={(accion) => {
              if (accion === 'volver') navigate('/panel');
              else toast({ title: accion === 'factura' ? 'Factura creada (borrador)' : 'Cliente archivado' });
            }}>
              <MenuItem value="factura">Crear factura</MenuItem>
              <MenuItem value="archivar">Archivar</MenuItem>
              <MenuSeparator />
              <MenuItem value="volver">Volver al panel</MenuItem>
            </Menu>
          </MenuTrigger>
        </Inline>
      }
    >
      <Inline gap="md" align="center">
        <Avatar name={cliente.nombre} size="lg" decorative />
        <Badge tone={estado.tono}>{estado.texto}</Badge>
        <Badge tone="primary">Plan {cliente.plan}</Badge>
      </Inline>

      <Tabs defaultValue="resumen">
        <TabList aria-label="Información del cliente">
          <Tab value="resumen">Resumen</Tab>
          <Tab value="facturas">Facturas</Tab>
          <Tab value="actividad">Actividad</Tab>
          <Tab value="documentos">Documentos</Tab>
        </TabList>

        <TabPanel value="resumen">
          <Stack gap="lg">
            <Card>
              <CardHeader title="Datos de contacto" headingLevel={2} />
              <CardBody>
                <DescriptionList columns={2}>
                  <DescriptionListItem term="Correo">{cliente.correo}</DescriptionListItem>
                  <DescriptionListItem term="Teléfono">{cliente.telefono}</DescriptionListItem>
                  <DescriptionListItem term="Provincia">{cliente.provincia}</DescriptionListItem>
                  <DescriptionListItem term="Saldo pendiente">{colones(cliente.saldo)}</DescriptionListItem>
                </DescriptionList>
              </CardBody>
            </Card>
          </Stack>
        </TabPanel>

        <TabPanel value="facturas">
          <Table caption="Últimas facturas" size="sm">
            <TableHeader>
              <TableRow>
                <TableColumn>Número</TableColumn>
                <TableColumn>Fecha</TableColumn>
                <TableColumn>Estado</TableColumn>
                <TableColumn align="end">Monto</TableColumn>
              </TableRow>
            </TableHeader>
            <TableBody>
              {facturas.map((f) => (
                <TableRow key={f.numero}>
                  <TableRowHeader>{f.numero}</TableRowHeader>
                  <TableCell>{fecha(f.fecha)}</TableCell>
                  <TableCell>
                    <Badge tone={f.estado === 'Pagada' ? 'success' : 'danger'}>{f.estado}</Badge>
                  </TableCell>
                  <TableCell align="end">{colones(f.monto)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabPanel>

        <TabPanel value="actividad">
          <Timeline aria-label="Historial">
            {actividad.map((evento) => (
              <TimelineItem
                key={evento.que}
                title={<><strong>{evento.quien}</strong> {evento.que}</>}
                time={evento.cuando}
                icon={tipoEvento[evento.tipo].icono}
                tone={tipoEvento[evento.tipo].tono}
              >
                {'detalle' in evento ? evento.detalle : undefined}
              </TimelineItem>
            ))}
          </Timeline>
        </TabPanel>

        <TabPanel value="documentos">
          <Grid columns={{ base: 1, md: 2 }} gap="lg">
            <Card>
              <CardHeader title="Archivos" headingLevel={2} />
              <CardBody>
                <Tree aria-label="Archivos del cliente" defaultExpanded={['contratos']}
                  onAction={(archivo) => toast({ title: `Abriendo ${archivo}` })}>
                  <TreeItem id="contratos" label="Contratos" icon={<IconFolder />}>
                    <TreeItem id="contrato-2026.pdf" label="contrato-2026.pdf" icon={<IconFile />} />
                    <TreeItem id="anexo-precios.pdf" label="anexo-precios.pdf" icon={<IconFile />} />
                  </TreeItem>
                  <TreeItem id="identificacion" label="Identificación" icon={<IconFolder />}>
                    <TreeItem id="cedula.jpg" label="cedula.jpg" icon={<IconFile />} />
                  </TreeItem>
                  <TreeItem id="notas.txt" label="notas.txt" icon={<IconFile />} />
                </Tree>
              </CardBody>
            </Card>
            <Card>
              <CardHeader title="Subir documentos" headingLevel={2} />
              <CardBody>
                <Stack gap="lg">
                  <Meter label="Espacio usado" value={3.2} max={5} valueLabel="3,2 de 5 GB" description="El plan Pro incluye 5 GB por cliente." />
                  <Field label="Documentos" description="PDF o imágenes, hasta 5 archivos de 10 MB.">
                    <FileUpload multiple maxFiles={5} maxSize={10 * 1024 * 1024} accept=".pdf,image/*"
                      onChange={(archivos) => archivos.length > 0 && toast({ title: `${archivos.length} archivo(s) listos para subir` })} />
                  </Field>
                </Stack>
              </CardBody>
            </Card>
          </Grid>
        </TabPanel>
      </Tabs>
    </Pagina>
  );
}

/** Edición en un panel lateral: la ficha sigue a la vista detrás. */
function Editar({ cliente, onGuardar }: { cliente: DatosCliente; onGuardar: (c: DatosCliente) => void }) {
  const [abierto, setAbierto] = useState(false);
  const [plan, setPlan] = useState<string | null>(cliente.plan);
  const [error, setError] = useState<string | undefined>();

  function guardar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    const correo = String(datos.get('correo') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      setError('Escribe un correo como nombre@dominio.com');
      return;
    }
    onGuardar({
      ...cliente,
      nombre: String(datos.get('nombre') ?? cliente.nombre),
      correo,
      telefono: String(datos.get('telefono') ?? cliente.telefono),
      plan: (plan as DatosCliente['plan'] | null) ?? cliente.plan,
    });
    setAbierto(false);
    toast({ title: 'Cliente actualizado', tone: 'success' });
  }

  return (
    <DialogTrigger open={abierto} onOpenChange={(o) => { setAbierto(o); setError(undefined); }}>
      <Button startIcon={<IconPencil />}>Editar</Button>
      <Drawer title="Editar cliente" dismissable={false} size="md">
        <form onSubmit={guardar} noValidate className="contents">
          <DialogBody>
            <Stack gap="md">
              <Field label="Nombre" required>
                <Input name="nombre" defaultValue={cliente.nombre} autoComplete="off" />
              </Field>
              <Field label="Correo" required error={error}>
                <Input name="correo" type="email" defaultValue={cliente.correo} autoComplete="off" />
              </Field>
              <Field label="Teléfono">
                <Input name="telefono" type="tel" defaultValue={cliente.telefono} autoComplete="off" />
              </Field>
              <Field label="Plan">
                <Select value={plan} onChange={setPlan}>
                  <ListBoxItem value="Básico" description="Hasta 3 usuarios">Básico</ListBoxItem>
                  <ListBoxItem value="Pro" description="Hasta 20 usuarios">Pro</ListBoxItem>
                  <ListBoxItem value="Empresa" description="Sin límite, con soporte dedicado">Empresa</ListBoxItem>
                </Select>
              </Field>
            </Stack>
          </DialogBody>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setAbierto(false)}>Cancelar</Button>
            <Button type="submit">Guardar cambios</Button>
          </DialogFooter>
        </form>
      </Drawer>
    </DialogTrigger>
  );
}
