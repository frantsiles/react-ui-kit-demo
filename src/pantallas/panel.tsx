import {
  AlertDialog,
  Badge,
  Button,
  Card,
  CardBody,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridColumn,
  DataGridHeader,
  DataGridRow,
  DateRangePicker,
  EmptyState,
  Field,
  FilterChip,
  Grid,
  IconButton,
  Inline,
  Menu,
  MenuItem,
  MenuTrigger,
  Pagination,
  SearchInput,
  Stack,
  Stat,
  Text,
  toast,
  Toolbar,
  ToolbarSeparator,
  type IsoDateRange,
  type SortDescriptor,
} from '@frantsiles/components';
import { IconDownload, IconEllipsis, IconPlus, IconSearch, IconTrash } from '@frantsiles/icons';
import { useMemo, useState } from 'react';
import { clientes as iniciales, colones, estadoCliente, fecha, type Cliente, type EstadoCliente } from '../demo/datos';
import { Pagina } from '../demo/pagina';
import { navigate } from '../demo/router';

const porPagina = 8;

export function Panel() {
  const [clientes, setClientes] = useState(iniciales);
  const [consulta, setConsulta] = useState('');
  const [estados, setEstados] = useState<string[]>([]);
  const [alta, setAlta] = useState<IsoDateRange | null>(null);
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
        (!alta || (c.alta >= alta.start && c.alta <= alta.end)),
    );
    const campo = orden.column as keyof Cliente;
    lista.sort((a, b) => {
      const comparacion = String(a[campo]).localeCompare(String(b[campo]), 'es', { numeric: true });
      return orden.direction === 'ascending' ? comparacion : -comparacion;
    });
    return lista;
  }, [clientes, consulta, estados, alta, orden]);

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
        <li><Stat label="Clientes" value={clientes.length} description="En total" /></li>
        <li>
          <Stat label="Activos" value={activos} description={`${Math.round((activos / clientes.length) * 100)} % del total`} />
        </li>
        <li>
          <Stat label="Morosos" value={morosos.length} description={`${colones(saldoMoroso)} por cobrar`} />
        </li>
      </Grid>

      <Card variant="subtle">
        <CardBody>
          <Grid columns={{ base: 1, md: 2 }} gap="md">
            <Field label="Buscar" >
              <SearchInput placeholder="Nombre o correo" value={consulta} onChange={(e) => { setConsulta(e.target.value); setPagina(1); }} />
            </Field>
            <Field label="Fecha de alta" optional>
              <DateRangePicker value={alta} onChange={(v) => { setAlta(v); setPagina(1); }} />
            </Field>
          </Grid>
          <Stack gap="xs" className="mt-ui-md">
            <Text id="filtro-estado" variant="label">Estado</Text>
            <Inline gap="sm" role="group" aria-labelledby="filtro-estado">
              {(Object.keys(estadoCliente) as EstadoCliente[]).map((estado) => (
                <FilterChip
                  key={estado}
                  pressed={estados.includes(estado)}
                  onChange={(activo) => {
                    setEstados((lista) => (activo ? [...lista, estado] : lista.filter((e) => e !== estado)));
                    setPagina(1);
                  }}
                  count={clientes.filter((c) => c.estado === estado).length}
                >
                  {estadoCliente[estado].texto}
                </FilterChip>
              ))}
            </Inline>
          </Stack>
        </CardBody>
      </Card>

      <Stack gap="sm">
        <Inline justify="between" align="center" gap="sm">
          <Text role="status" tone="muted">
            {filtrados.length} clientes{elegidos.length > 0 ? ` · ${elegidos.length} seleccionados` : ''}
          </Text>
          {elegidos.length > 0 && (
            <Toolbar aria-label="Acciones de la selección">
              <Button size="sm" variant="outline" onClick={() => { toast({ title: `Correo enviado a ${elegidos.length} clientes` }); }}>
                Enviar correo
              </Button>
              <Button size="sm" variant="outline" tone="danger" startIcon={<IconTrash />} onClick={() => setConfirmar(true)}>
                Eliminar
              </Button>
              <ToolbarSeparator />
              <Button size="sm" variant="ghost" onClick={() => setElegidos([])}>Quitar selección</Button>
            </Toolbar>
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
              <EmptyState size="sm" icon={<IconSearch />} title="Ningún cliente coincide" description="Cambia la búsqueda o los filtros." />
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
    </Pagina>
  );
}
