import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  CheckboxGroup,
  EmptyState,
  Field,
  Grid,
  Heading,
  Inline,
  ListBoxItem,
  RangeSlider,
  SearchInput,
  Select,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  TableRowHeader,
  Tag,
  Text,
  ToggleButtonGroup,
  ToggleButtonGroupItem,
} from '@frantsiles/components';
import { IconSearch } from '@frantsiles/icons';
import { useMemo, useState } from 'react';
import { colones, productos } from '../demo/datos';
import { Pagina } from '../demo/pagina';

const categorias = [...new Set(productos.map((p) => p.categoria))];
/** Tope del filtro de precio: el producto más caro, redondeado a ₡10.000. */
const precioTope = Math.ceil(Math.max(...productos.map((p) => p.precio)) / 10_000) * 10_000;
const sinLimite: [number, number] = [0, precioTope];
const formatoColones: Intl.NumberFormatOptions = { style: 'currency', currency: 'CRC', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 };

export function Busqueda() {
  const [consulta, setConsulta] = useState('');
  const [elegidas, setElegidas] = useState<string[]>([]);
  const [precio, setPrecio] = useState<[number, number]>(sinLimite);
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [orden, setOrden] = useState<string | null>('relevancia');
  const [vista, setVista] = useState<string[]>(['tarjetas']);
  const [minimo, maximo] = precio;

  const resultados = useMemo(() => {
    const texto = consulta.trim().toLowerCase();
    const lista = productos.filter(
      (p) =>
        (!texto || p.nombre.toLowerCase().includes(texto)) &&
        (elegidas.length === 0 || elegidas.includes(p.categoria)) &&
        p.precio >= minimo &&
        p.precio <= maximo &&
        (!soloDisponibles || p.stock > 0),
    );
    if (orden === 'menor') lista.sort((a, b) => a.precio - b.precio);
    if (orden === 'mayor') lista.sort((a, b) => b.precio - a.precio);
    return lista;
  }, [consulta, elegidas, minimo, maximo, soloDisponibles, orden]);

  const filtros = [
    ...elegidas.map((c) => ({ texto: c, quitar: () => setElegidas((l) => l.filter((x) => x !== c)) })),
    ...(minimo > 0 ? [{ texto: `Desde ${colones(minimo)}`, quitar: () => setPrecio(([, hasta]) => [0, hasta]) }] : []),
    ...(maximo < precioTope ? [{ texto: `Hasta ${colones(maximo)}`, quitar: () => setPrecio(([desde]) => [desde, precioTope]) }] : []),
    ...(soloDisponibles ? [{ texto: 'Con stock', quitar: () => setSoloDisponibles(false) }] : []),
  ];

  const limpiar = () => {
    setElegidas([]);
    setPrecio(sinLimite);
    setSoloDisponibles(false);
  };

  return (
    <Pagina
      titulo="Búsqueda y filtros"
      descripcion="Filtros que se aplican al instante, filtros activos como etiquetas, orden, cambio de vista y aviso del número de resultados."
      ancho="xl"
    >
      <SearchInput
        aria-label="Buscar productos"
        placeholder="Buscar por nombre…"
        value={consulta}
        onChange={(event) => setConsulta(event.target.value)}
      />
      <div className="grid gap-ui-lg @ui-lg:grid-cols-[16rem_minmax(0,1fr)]">
        <Card as="aside" variant="subtle" aria-label="Filtros" className="self-start">
          <CardBody>
            <Stack gap="lg">
              <Heading level={2} size="sm">Filtros</Heading>
              <CheckboxGroup label="Categoría" value={elegidas} onChange={setElegidas} size="sm">
                {categorias.map((c) => (
                  <Checkbox key={c} value={c}>{c}</Checkbox>
                ))}
              </CheckboxGroup>
              <RangeSlider
                label="Precio"
                min={0}
                max={precioTope}
                step={5000}
                value={precio}
                onChange={setPrecio}
                formatOptions={formatoColones}
                thumbLabels={['Precio mínimo', 'Precio máximo']}
              />
              <Switch checked={soloDisponibles} onChange={(e) => setSoloDisponibles(e.target.checked)} size="sm">
                Solo con stock
              </Switch>
              <Button variant="outline" size="sm" onClick={limpiar} disabled={filtros.length === 0}>
                Limpiar filtros
              </Button>
            </Stack>
          </CardBody>
        </Card>

        <Stack gap="md">
          <Inline justify="between" align="end" gap="md">
            {/* Anuncia la cantidad al cambiar los filtros, sin mover el foco */}
            <Text role="status" weight="semibold">
              {resultados.length === 1 ? '1 producto' : `${resultados.length} productos`}
            </Text>
            <Inline gap="md" align="end">
              <Field label="Ordenar por" size="sm">
                <Select value={orden} onChange={setOrden} size="sm">
                  <ListBoxItem value="relevancia">Relevancia</ListBoxItem>
                  <ListBoxItem value="menor">Menor precio</ListBoxItem>
                  <ListBoxItem value="mayor">Mayor precio</ListBoxItem>
                </Select>
              </Field>
              <ToggleButtonGroup aria-label="Vista" value={vista} onChange={setVista} size="sm">
                <ToggleButtonGroupItem value="tarjetas">Tarjetas</ToggleButtonGroupItem>
                <ToggleButtonGroupItem value="tabla">Tabla</ToggleButtonGroupItem>
              </ToggleButtonGroup>
            </Inline>
          </Inline>

          {filtros.length > 0 && (
            <Inline as="ul" gap="xs" aria-label="Filtros activos">
              {filtros.map((f) => (
                <li key={f.texto}>
                  <Tag onRemove={f.quitar} size="sm">{f.texto}</Tag>
                </li>
              ))}
            </Inline>
          )}

          {resultados.length === 0 ? (
            <EmptyState
              icon={<IconSearch />}
              title="No hay productos con esos filtros"
              description="Prueba con otra búsqueda o quita algún filtro."
              actions={
                <Button size="sm" variant="outline" onClick={() => { limpiar(); setConsulta(''); }}>
                  Ver todos los productos
                </Button>
              }
            />
          ) : vista[0] === 'tarjetas' ? (
            <Grid as="ul" minItemWidth="13rem" gap="md" aria-label="Resultados">
              {resultados.map((p) => (
                <Card key={p.id} as="li">
                  <CardHeader title={p.nombre} headingLevel={2} description={p.categoria} />
                  <CardBody>
                    <Inline justify="between" align="center">
                      <Text weight="semibold">{colones(p.precio)}</Text>
                      {p.stock > 0 ? <Badge tone="success">En stock</Badge> : <Badge tone="danger">Agotado</Badge>}
                    </Inline>
                  </CardBody>
                </Card>
              ))}
            </Grid>
          ) : (
            <Table aria-label="Resultados" size="sm">
              <TableHeader>
                <TableRow>
                  <TableColumn>Producto</TableColumn>
                  <TableColumn>Categoría</TableColumn>
                  <TableColumn align="end">Precio</TableColumn>
                  <TableColumn align="end">Stock</TableColumn>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resultados.map((p) => (
                  <TableRow key={p.id}>
                    <TableRowHeader>{p.nombre}</TableRowHeader>
                    <TableCell>{p.categoria}</TableCell>
                    <TableCell align="end">{colones(p.precio)}</TableCell>
                    <TableCell align="end">{p.stock}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Stack>
      </div>
    </Pagina>
  );
}
