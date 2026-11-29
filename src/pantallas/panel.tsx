import {
  AlertDialog,
  Badge,
  Button,
  Card,
  CardBody,
  Checkbox,
  CheckboxGroup,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridColumn,
  DataGridHeader,
  DataGridRow,
  DatePicker,
  Field,
  Grid,
  IconButton,
  Inline,
  Menu,
  MenuItem,
  MenuTrigger,
  Pagination,
  SearchInput,
  Stack,
  Text,
  toast,
  type SortDescriptor,
} from '@frantsiles/components';
import { IconDownload, IconEllipsis, IconPlus, IconTrash } from '@frantsiles/icons';
import { useMemo, useState } from 'react';
import { clientes as iniciales, colones, estadoCliente, fecha, type Cliente, type EstadoCliente } from '../demo/datos';
import { Faltante } from '../demo/faltante';
import { Pagina } from '../demo/pagina';
import { navigate } from '../demo/router';

const porPagina = 8;

export function Panel() {
  const [clientes, setClientes] = useState(iniciales);
  const [consulta, setConsulta] = useState('');
  const [estados, setEstados] = useState<string[]>([]);
  const [desde, setDesde] = useState<string | null>(null);
  const [hasta, setHasta] = useState<string | null>(null);
  const [orden, setOrden] = useState<SortDescriptor>({ column: 'nombre', direction: 'ascending' });
  const [pagina, setPagina] = useState(1);
  const [elegidos, setElegidos] = useState<string[]>([]);
  const [confirmar, setConfirmar] = useState(false);

  const filtrados = useMemo(() => {
    const texto = consulta.trim().toLowerCase();
    const lista = clientes.filter(
      (c) =>
        (!texto || c.nombre.toLowerCase().includes(texto) || c.correo.includes(texto)) &&
        (estados.length === 0 || estados.includes(c.estado)) &&
        (!desde || c.alta >= desde) &&
        (!hasta || c.alta <= hasta),
    );
    const campo = orden.column as keyof Cliente;
    lista.sort((a, b) => {
      const comparacion = String(a[campo]).localeCompare(String(b[campo]), 'es', { numeric: true });
      return orden.direction === 'ascending' ? comparacion : -comparacion;
    });
    return lista;
  }, [clientes, consulta, estados, desde, hasta, orden]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / porPagina));
  const paginaActual = Math.min(pagina, totalPaginas);
  const visibles = filtrados.slice((paginaActual - 1) * porPagina, paginaActual * porPagina);

  const activos = clientes.filter((c) => c.estado === 'activo').length;
  const morosos = clientes.filter((c) => c.estado === 'moroso');
  const saldoMoroso = morosos.reduce((total, c) => total + c.saldo, 0);

  function eliminar() {
    const cantidad = elegidos.length;
    const antes = clientes;
    setClientes((lista) => lista.filter((c) => !elegidos.includes(c.id)));
    setElegidos([]);
    toast({
      title: cantidad === 1 ? 'Se eliminó 1 cliente' : `Se eliminaron ${cantidad} clientes`,
      tone: 'success',
      action: { label: 'Deshacer', onAction: () => setClientes(antes) },
    });
  }

  return (
    <Pagina
      titulo="Panel de clientes"
      descripcion="Grilla con búsqueda, filtros, orden, paginación, selección para acciones masivas y confirmación."
      ancho="xl"
      acciones={
        <Inline gap="sm">
          <Button variant="outline" startIcon={<IconDownload />} onClick={() => toast({ title: 'Exportación lista', description: 'clientes.csv' })}>
            Exportar
          </Button>
          <Button startIcon={<IconPlus />} onClick={() => navigate('/formularios/registro')}>Nuevo cliente</Button>
        </Inline>
      }
    >
      <Grid minItemWidth="14rem" gap="md" as="ul" aria-label="Indicadores">
        <Indicador etiqueta="Clientes" valor={String(clientes.length)} detalle="en total" />
        <Indicador etiqueta="Activos" valor={String(activos)} detalle={`${Math.round((activos / clientes.length) * 100)} % del total`} tono="success" />
        <Indicador etiqueta="Morosos" valor={String(morosos.length)} detalle={`${colones(saldoMoroso)} por cobrar`} tono="danger" />
      </Grid>
      <Faltante id="statCard" />

      <Card variant="subtle">
        <CardBody>
          <Grid columns={{ base: 1, md: 2, lg: 4 }} gap="md">
            <Field label="Buscar" >
              <SearchInput placeholder="Nombre o correo" value={consulta} onChange={(e) => { setConsulta(e.target.value); setPagina(1); }} />
            </Field>
            <Field label="Alta desde" optional>
              <DatePicker value={desde} onChange={(v) => { setDesde(v); setPagina(1); }} {...(hasta ? { max: hasta } : {})} />
            </Field>
            <Field label="Alta hasta" optional>
              <DatePicker value={hasta} onChange={(v) => { setHasta(v); setPagina(1); }} {...(desde ? { min: desde } : {})} />
            </Field>
            <CheckboxGroup label="Estado" value={estados} onChange={(v) => { setEstados(v); setPagina(1); }} orientation="horizontal" size="sm">
              {(Object.keys(estadoCliente) as EstadoCliente[]).map((estado) => (
                <Checkbox key={estado} value={estado}>{estadoCliente[estado].texto}</Checkbox>
              ))}
            </CheckboxGroup>
          </Grid>
        </CardBody>
      </Card>

      <Stack gap="sm">
        <Inline justify="between" align="center" gap="sm">
          <Text role="status" tone="muted">
            {filtrados.length} clientes{elegidos.length > 0 ? ` · ${elegidos.length} seleccionados` : ''}
          </Text>
          {elegidos.length > 0 && (
            <Inline gap="sm" role="group" aria-label="Acciones de la selección">
              <Button size="sm" variant="outline" onClick={() => { toast({ title: `Correo enviado a ${elegidos.length} clientes` }); }}>
                Enviar correo
              </Button>
              <Button size="sm" variant="outline" tone="danger" startIcon={<IconTrash />} onClick={() => setConfirmar(true)}>
                Eliminar
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setElegidos([])}>Quitar selección</Button>
            </Inline>
          )}
        </Inline>

        <DataGrid
          aria-label="Clientes"
          selectionMode="multiple"
          value={elegidos}
          onChange={setElegidos}
          sortDescriptor={orden}
          onSortChange={setOrden}
          onRowAction={(id) => navigate(`/clientes/${id}`)}
        >
          <DataGridHeader>
            <DataGridColumn id="nombre" rowHeader sortable>Nombre</DataGridColumn>
            <DataGridColumn id="plan" sortable>Plan</DataGridColumn>
            <DataGridColumn id="estado" sortable>Estado</DataGridColumn>
            <DataGridColumn id="provincia" sortable>Provincia</DataGridColumn>
            <DataGridColumn id="alta" sortable>Alta</DataGridColumn>
            <DataGridColumn id="saldo" sortable align="end">Saldo</DataGridColumn>
            <DataGridColumn id="acciones" textValue="Acciones"><span className="sr-only">Acciones</span></DataGridColumn>
          </DataGridHeader>
          <DataGridBody
            items={visibles}
            emptyState={
              <Stack gap="xs" align="center" className="py-ui-lg">
                <Text weight="semibold">Ningún cliente coincide</Text>
                <Text tone="muted" variant="body-sm">Cambia la búsqueda o los filtros.</Text>
              </Stack>
            }
          >
            {(c) => (
              <DataGridRow id={c.id} textValue={c.nombre}>
                <DataGridCell>{c.nombre}</DataGridCell>
                <DataGridCell>{c.plan}</DataGridCell>
                <DataGridCell textValue={estadoCliente[c.estado].texto}>
                  <Badge tone={estadoCliente[c.estado].tono}>{estadoCliente[c.estado].texto}</Badge>
                </DataGridCell>
                <DataGridCell>{c.provincia}</DataGridCell>
                <DataGridCell>{fecha(c.alta)}</DataGridCell>
                <DataGridCell align="end">{colones(c.saldo)}</DataGridCell>
                <DataGridCell textValue="Acciones">
                  <MenuTrigger>
                    <IconButton label={`Acciones de ${c.nombre}`} size="sm"><IconEllipsis /></IconButton>
                    <Menu onAction={(accion) => {
                      if (accion === 'ver') navigate(`/clientes/${c.id}`);
                      else toast({ title: accion === 'correo' ? `Correo a ${c.nombre}` : `Cliente ${c.nombre} archivado` });
                    }}>
                      <MenuItem value="ver">Ver ficha</MenuItem>
                      <MenuItem value="correo">Enviar correo</MenuItem>
                      <MenuItem value="archivar">Archivar</MenuItem>
                    </Menu>
                  </MenuTrigger>
                </DataGridCell>
              </DataGridRow>
            )}
          </DataGridBody>
        </DataGrid>

        <Inline justify="end">
          <Pagination page={paginaActual} totalPages={totalPaginas} onChange={setPagina} />
        </Inline>
      </Stack>

      <AlertDialog
        open={confirmar}
        onOpenChange={setConfirmar}
        title={elegidos.length === 1 ? '¿Eliminar 1 cliente?' : `¿Eliminar ${elegidos.length} clientes?`}
        confirmLabel="Eliminar"
        onConfirm={eliminar}
      >
        Se borran sus datos y su historial. Podrás deshacerlo desde el aviso unos segundos.
      </AlertDialog>

      <Faltante id="toolbar" />
      <Faltante id="dateRangePicker" />
      <Faltante id="filterChip" />
    </Pagina>
  );
}

function Indicador({ etiqueta, valor, detalle, tono }: {
  etiqueta: string;
  valor: string;
  detalle: string;
  tono?: 'success' | 'danger';
}) {
  return (
    <Card as="li">
      <CardBody>
        <Stack gap="xs">
          <Text variant="label" tone="muted">{etiqueta}</Text>
          <p className="text-ui-heading-lg font-ui-semibold">{valor}</p>
          <Text variant="body-sm" {...(tono ? { tone: tono } : { tone: 'muted' })}>{detalle}</Text>
        </Stack>
      </CardBody>
    </Card>
  );
}
