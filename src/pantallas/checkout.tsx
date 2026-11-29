import {
  Alert,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  DatePicker,
  Field,
  Grid,
  Heading,
  Input,
  InputGroup,
  NativeSelect,
  NumberInput,
  Radio,
  RadioGroup,
  Stack,
  Step,
  Stepper,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableFooter,
  TableHeader,
  TableRow,
  TableRowHeader,
  Text,
  Textarea,
  toast,
} from '@frantsiles/components';
import { IconArrowLeft, IconArrowRight } from '@frantsiles/icons';
import { useRef, useState } from 'react';
import { colones, esperar, fecha, productos, provinciasCR } from '../demo/datos';
import { ResumenErrores, type Errores } from '../demo/formulario';
import { Pagina } from '../demo/pagina';

const pasos = ['Carrito', 'Envío', 'Pago', 'Confirmar'] as const;

const envios = {
  estandar: { texto: 'Estándar (3 a 5 días)', costo: 2500 },
  express: { texto: 'Express (al día siguiente)', costo: 6500 },
  retiro: { texto: 'Retiro en tienda', costo: 0 },
} as const;
type Envio = keyof typeof envios;

const etiquetas: Record<string, string> = {
  direccion: 'Dirección',
  provincia: 'Provincia',
  entrega: 'Fecha de entrega',
  titular: 'Titular de la tarjeta',
  tarjeta: 'Número de tarjeta',
  vence: 'Vencimiento',
  sinpe: 'Teléfono de SINPE Móvil',
};

/** Fecha ISO de hoy más `dias`. */
const enDias = (dias: number) => new Date(Date.now() + dias * 86_400_000).toISOString().slice(0, 10);
const esDomingo = (iso: string) => new Date(`${iso}T12:00:00`).getDay() === 0;

export function Checkout() {
  const [paso, setPaso] = useState(0);
  const [invalidos, setInvalidos] = useState<number[]>([]);
  const [errores, setErrores] = useState<Errores>({});
  const [intento, setIntento] = useState(0);
  const [cantidades, setCantidades] = useState<Record<string, number>>({ p1: 1, p3: 2, p8: 1 });
  const [envio, setEnvio] = useState<Envio>('estandar');
  const [direccion, setDireccion] = useState('');
  const [provincia, setProvincia] = useState('');
  const [entrega, setEntrega] = useState<string | null>(null);
  const [pago, setPago] = useState('tarjeta');
  const [sinpe, setSinpe] = useState('');
  const [tarjeta, setTarjeta] = useState({ titular: '', numero: '', vence: '' });
  const [pagando, setPagando] = useState(false);
  const [pedido, setPedido] = useState<string | null>(null);
  const titulo = useRef<HTMLHeadingElement>(null);

  const items = productos.filter((p) => (cantidades[p.id] ?? 0) > 0);
  const subtotal = items.reduce((total, p) => total + p.precio * (cantidades[p.id] ?? 0), 0);
  const total = subtotal + envios[envio].costo;

  function validar(indice: number): Errores {
    const nuevos: Errores = {};
    if (indice === 1 && envio !== 'retiro') {
      if (!direccion.trim()) nuevos['direccion'] = 'Escribe la dirección de entrega';
      if (!provincia) nuevos['provincia'] = 'Elige la provincia';
      if (!entrega) nuevos['entrega'] = 'Elige un día de entrega (de lunes a sábado)';
    }
    if (indice === 2 && pago === 'tarjeta') {
      if (!tarjeta.titular.trim()) nuevos['titular'] = 'Escribe el nombre como aparece en la tarjeta';
      if (tarjeta.numero.replace(/\s/g, '').length < 15) nuevos['tarjeta'] = 'Escribe los 15 o 16 dígitos de la tarjeta';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(tarjeta.vence)) nuevos['vence'] = 'Escribe el vencimiento como MM/AA';
    }
    if (indice === 2 && pago === 'sinpe' && sinpe.replace(/\D/g, '').length !== 8) {
      nuevos['sinpe'] = 'Escribe los 8 dígitos del teléfono';
    }
    return nuevos;
  }

  function irA(indice: number) {
    setErrores({});
    setPaso(indice);
    // Al cambiar de paso, el foco va al título del paso (como un cambio de página)
    requestAnimationFrame(() => titulo.current?.focus());
  }

  function siguiente() {
    const nuevos = validar(paso);
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) {
      setInvalidos((lista) => [...new Set([...lista, paso])]);
      setIntento((n) => n + 1);
      return;
    }
    setInvalidos((lista) => lista.filter((i) => i !== paso));
    irA(paso + 1);
  }

  async function pagar() {
    setPagando(true);
    await esperar(1500);
    setPagando(false);
    const numero = `P-${Math.floor(10000 + Math.random() * 89999)}`;
    setPedido(numero);
    toast({ title: 'Pago aprobado', description: `Pedido ${numero}`, tone: 'success' });
  }

  if (pedido) {
    return (
      <Pagina titulo="Checkout" ancho="md">
        <Alert tone="success" role="status" title={`Pedido ${pedido} confirmado`}
          actions={<Button size="sm" variant="outline" onClick={() => { setPedido(null); irA(0); }}>Hacer otro pedido</Button>}>
          Total pagado: {colones(total)}. Te enviamos el comprobante por correo.
        </Alert>
      </Pagina>
    );
  }

  return (
    <Pagina
      titulo="Checkout"
      descripcion="Formulario largo en pasos: validación por paso, pasos con error marcados y vuelta a pasos anteriores."
    >
      <Stepper current={paso} onChange={irA} aria-label="Pasos de la compra">
        {pasos.map((nombre, i) => (
          <Step key={nombre} label={nombre} invalid={invalidos.includes(i)} />
        ))}
      </Stepper>

      <Card>
        <CardHeader
          title={
            <span ref={titulo} tabIndex={-1} className="outline-hidden">
              Paso {paso + 1} de {pasos.length}: {pasos[paso]}
            </span>
          }
          headingLevel={2}
        />
        <CardBody>
          <Stack gap="lg">
            <ResumenErrores errores={errores} etiquetas={etiquetas} intento={intento} />

            {paso === 0 && (
              <Stack gap="md">
                <Table caption="Productos en el carrito" size="sm">
                  <TableHeader>
                    <TableRow>
                      <TableColumn>Producto</TableColumn>
                      <TableColumn align="end">Precio</TableColumn>
                      <TableColumn>Cantidad</TableColumn>
                      <TableColumn align="end">Subtotal</TableColumn>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productos.slice(0, 4).concat(productos.slice(7)).map((p) => (
                      <TableRow key={p.id}>
                        <TableRowHeader>{p.nombre}</TableRowHeader>
                        <TableCell align="end">{colones(p.precio)}</TableCell>
                        <TableCell>
                          <NumberInput
                            min={0}
                            max={p.stock}
                            size="sm"
                            className="w-32"
                            aria-label={`Cantidad de ${p.nombre}`}
                            value={cantidades[p.id] ?? 0}
                            disabled={p.stock === 0}
                            onChange={(valor) => setCantidades((c) => ({ ...c, [p.id]: valor ?? 0 }))}
                          />
                        </TableCell>
                        <TableCell align="end">
                          {p.stock === 0 ? 'Agotado' : colones(p.precio * (cantidades[p.id] ?? 0))}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                  <TableFooter>
                    <TableRow>
                      <TableRowHeader colSpan={3}>Subtotal</TableRowHeader>
                      <TableCell align="end">{colones(subtotal)}</TableCell>
                    </TableRow>
                  </TableFooter>
                </Table>
              </Stack>
            )}

            {paso === 1 && (
              <Stack gap="lg">
                <RadioGroup label="Forma de entrega" value={envio} onChange={(v) => setEnvio(v as Envio)}>
                  {Object.entries(envios).map(([valor, opcion]) => (
                    <Radio key={valor} value={valor} description={opcion.costo ? colones(opcion.costo) : 'Gratis'}>
                      {opcion.texto}
                    </Radio>
                  ))}
                </RadioGroup>
                {envio !== 'retiro' && (
                  <>
                    <Field label={etiquetas['direccion']} id="direccion" required error={errores['direccion']}
                      description="Señas exactas: barrio, calle, color de la casa.">
                      <Textarea rows={2} value={direccion} onChange={(e) => setDireccion(e.target.value)} autoComplete="street-address" />
                    </Field>
                    <Grid columns={{ base: 1, sm: 2 }} gap="md">
                      <Field label={etiquetas['provincia']} id="provincia" required error={errores['provincia']}>
                        <NativeSelect value={provincia} onChange={(e) => setProvincia(e.target.value)} placeholder="Elige una provincia">
                          {provinciasCR.map((p) => <option key={p} value={p}>{p}</option>)}
                        </NativeSelect>
                      </Field>
                      <Field label={etiquetas['entrega']} id="entrega" required error={errores['entrega']}
                        description="De lunes a sábado.">
                        <DatePicker value={entrega} onChange={setEntrega} min={enDias(1)} max={enDias(30)} unavailable={esDomingo} />
                      </Field>
                    </Grid>
                  </>
                )}
              </Stack>
            )}

            {paso === 2 && (
              <Stack gap="lg">
                <RadioGroup label="Método de pago" value={pago} onChange={setPago} orientation="horizontal">
                  <Radio value="tarjeta">Tarjeta</Radio>
                  <Radio value="sinpe">SINPE Móvil</Radio>
                  <Radio value="transferencia">Transferencia</Radio>
                </RadioGroup>
                {pago === 'tarjeta' ? (
                  <>
                    <Alert tone="primary" title="Es una demo">
                      No se envía ni se guarda nada. Escribe datos inventados.
                    </Alert>
                    <Field label={etiquetas['titular']} id="titular" required error={errores['titular']}>
                      <Input value={tarjeta.titular} onChange={(e) => setTarjeta({ ...tarjeta, titular: e.target.value })} autoComplete="off" />
                    </Field>
                    <Grid columns={{ base: 1, sm: 2 }} gap="md">
                      <Field label={etiquetas['tarjeta']} id="tarjeta" required error={errores['tarjeta']}>
                        <Input value={tarjeta.numero} onChange={(e) => setTarjeta({ ...tarjeta, numero: e.target.value })}
                          inputMode="numeric" autoComplete="off" />
                      </Field>
                      <Field label={etiquetas['vence']} id="vence" required description="MM/AA" error={errores['vence']}>
                        <Input value={tarjeta.vence} onChange={(e) => setTarjeta({ ...tarjeta, vence: e.target.value })}
                          inputMode="numeric" autoComplete="off" />
                      </Field>
                    </Grid>
                  </>
                ) : pago === 'sinpe' ? (
                  <Field label={etiquetas['sinpe']} id="sinpe" required error={errores['sinpe']}
                    description="Te enviamos la solicitud de pago a este número.">
                    <InputGroup start="+506">
                      <Input value={sinpe} onChange={(e) => setSinpe(e.target.value)} type="tel" inputMode="tel" autoComplete="tel-national" />
                    </InputGroup>
                  </Field>
                ) : (
                  <Text>Al confirmar te mostraremos los datos para pagar por transferencia.</Text>
                )}
              </Stack>
            )}

            {paso === 3 && (
              <Stack gap="md">
                <Heading level={3} size="sm">Resumen</Heading>
                <Table aria-label="Resumen del pedido" size="sm">
                  <TableHeader>
                    <TableRow>
                      <TableColumn>Concepto</TableColumn>
                      <TableColumn align="end">Monto</TableColumn>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((p) => (
                      <TableRow key={p.id}>
                        <TableRowHeader>{p.nombre} × {cantidades[p.id]}</TableRowHeader>
                        <TableCell align="end">{colones(p.precio * (cantidades[p.id] ?? 0))}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableRowHeader>{envios[envio].texto}</TableRowHeader>
                      <TableCell align="end">{colones(envios[envio].costo)}</TableCell>
                    </TableRow>
                  </TableBody>
                  <TableFooter>
                    <TableRow>
                      <TableRowHeader>Total</TableRowHeader>
                      <TableCell align="end">{colones(total)}</TableCell>
                    </TableRow>
                  </TableFooter>
                </Table>
                {envio !== 'retiro' && entrega && (
                  <Text tone="muted">Entrega el {fecha(entrega)} en {provincia}.</Text>
                )}
              </Stack>
            )}
          </Stack>
        </CardBody>
        <CardFooter align="between">
          <Button variant="ghost" startIcon={<IconArrowLeft />} disabled={paso === 0} onClick={() => irA(paso - 1)}>
            Anterior
          </Button>
          {paso < pasos.length - 1 ? (
            <Button endIcon={<IconArrowRight />} onClick={siguiente} disabled={items.length === 0}>
              Continuar
            </Button>
          ) : (
            <Button onClick={pagar} loading={pagando}>Pagar {colones(total)}</Button>
          )}
        </CardFooter>
      </Card>
    </Pagina>
  );
}
