import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  EmptyState,
  Heading,
  Link,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  TableRowHeader,
  Text,
} from '@frantsiles/components';
import { sinMarcas } from '../demo/faltante';
import { IconCircleCheck } from '@frantsiles/icons';
import { descartados, faltantes, hallazgos, incorporados, type Faltante } from '../demo/faltantes';
import { Pagina } from '../demo/pagina';
import { to } from '../demo/router';

const tonoPrioridad = { alta: 'danger', media: 'warning', baja: 'neutral' } as const;
const orden = { alta: 0, media: 1, baja: 2 } as const;

export function Faltantes() {
  const lista: Faltante[] = Object.values(faltantes).sort((a, b) => orden[a.prioridad] - orden[b.prioridad]);
  return (
    <Pagina
      titulo="Componentes faltantes"
      descripcion="Lo que estas pantallas necesitaron y el kit todavía no tiene, con la alternativa usada, y lo que ya se incorporó. Es la lista de trabajo para la próxima fase."
      ancho="xl"
    >
      {lista.length === 0 ? (
        <EmptyState
          icon={<IconCircleCheck />}
          title="No falta ningún componente"
          description="El kit cubre todo lo que estas pantallas necesitaron. Si una pantalla nueva necesita algo que no existe, se anota aquí."
        />
      ) : (
        <Table caption={`${lista.length} componentes por crear`}>
          <TableHeader>
            <TableRow>
              <TableColumn>Componente</TableColumn>
              <TableColumn>Prioridad</TableColumn>
              <TableColumn>Para qué hace falta</TableColumn>
              <TableColumn>Alternativa en la demo</TableColumn>
              <TableColumn>Dónde</TableColumn>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lista.map((f) => (
              <TableRow key={f.componente}>
                <TableRowHeader>{f.componente}</TableRowHeader>
                <TableCell>
                  <Badge tone={tonoPrioridad[f.prioridad]}>{f.prioridad}</Badge>
                </TableCell>
                <TableCell>{sinMarcas(f.necesidad)}</TableCell>
                <TableCell>{sinMarcas(f.alternativa)}</TableCell>
                <TableCell>
                  <Stack as="ul" gap="xs">
                    {f.pantallas.map((p) => (
                      <li key={p}>
                        <Link href={to(p)}>{p}</Link>
                      </li>
                    ))}
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Table caption="Ya incorporados al kit">
        <TableHeader>
          <TableRow>
            <TableColumn>Componente</TableColumn>
            <TableColumn>Dónde se usa</TableColumn>
          </TableRow>
        </TableHeader>
        <TableBody>
          {incorporados.map((f) => (
            <TableRow key={f.componente}>
              <TableRowHeader>{f.componente}</TableRowHeader>
              <TableCell>
                <Stack as="ul" gap="xs">
                  {f.pantallas.map((p) => (
                    <li key={p}>
                      <Link href={to(p)}>{p}</Link>
                    </li>
                  ))}
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {hallazgos.length > 0 && (
        <Card as="section">
          <CardHeader title="Detalles del kit" headingLevel={2} description="En componentes que ya existen." />
          <CardBody>
            <Stack as="ul" gap="md">
              {hallazgos.map((h) => (
                <li key={h.componente}>
                  <Heading level={3} size="sm">{h.componente}</Heading>
                  <Text>{sinMarcas(h.detalle)}</Text>
                  <Text tone="muted">Sugerencia: {sinMarcas(h.sugerencia)}</Text>
                </li>
              ))}
            </Stack>
          </CardBody>
        </Card>
      )}

      <Card as="section" variant="subtle">
        <CardHeader title="Evaluados y descartados" headingLevel={2} description="El kit ya alcanza o es mejor no tenerlos." />
        <CardBody>
          <Stack as="ul" gap="md">
            {descartados.map((d) => (
              <li key={d.componente}>
                <Heading level={3} size="sm">{d.componente}</Heading>
                <Text tone="muted">{sinMarcas(d.motivo)}</Text>
              </li>
            ))}
          </Stack>
        </CardBody>
      </Card>
    </Pagina>
  );
}
