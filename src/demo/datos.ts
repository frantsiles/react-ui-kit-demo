/** Datos inventados para la demo. */

export type EstadoCliente = 'activo' | 'moroso' | 'prueba' | 'baja';

export interface Cliente {
  id: string;
  nombre: string;
  correo: string;
  telefono: string;
  plan: 'Básico' | 'Pro' | 'Empresa';
  estado: EstadoCliente;
  provincia: string;
  saldo: number;
  alta: string;
}

const nombres = [
  'Ana Rojas', 'Luis Mora', 'Carla Jiménez', 'Diego Vargas', 'Elena Solís',
  'Fabián Castro', 'Gabriela Núñez', 'Héctor Araya', 'Isabel Quesada', 'Jorge Chaves',
  'Karla Méndez', 'Leonardo Ulate', 'María Fernández', 'Nicolás Brenes', 'Olga Segura',
  'Pablo Calderón', 'Raquel Monge', 'Sergio Alfaro', 'Tatiana Porras', 'Víctor Salas',
  'Wendy Arias', 'Ximena Rivera', 'Yolanda Zúñiga', 'Andrés Campos', 'Beatriz León',
  'César Murillo', 'Daniela Herrera', 'Esteban Vega', 'Fernanda Ruiz', 'Gustavo Pérez',
  'Hilda Soto', 'Iván Cordero', 'Julia Aguilar', 'Kevin Duarte', 'Laura Esquivel',
  'Mario Barrantes', 'Natalia Cruz', 'Óscar Guzmán', 'Paola Villalobos', 'Ricardo Ramírez',
];

const provincias = ['San José', 'Alajuela', 'Cartago', 'Heredia', 'Guanacaste', 'Puntarenas', 'Limón'];
const planes: Cliente['plan'][] = ['Básico', 'Pro', 'Empresa'];
const estados: EstadoCliente[] = ['activo', 'activo', 'activo', 'moroso', 'prueba', 'baja'];

const slug = (nombre: string) =>
  nombre
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(' ', '.');

export const clientes: Cliente[] = nombres.map((nombre, i) => ({
  id: `c-${1031 + i}`,
  nombre,
  correo: `${slug(nombre)}@ejemplo.com`,
  telefono: `+506 8${String(100 + i * 37).padStart(3, '0')}-${String(1000 + i * 211).slice(-4)}`,
  plan: planes[i % 3] ?? 'Básico',
  estado: estados[(i * 7) % estados.length] ?? 'activo',
  provincia: provincias[(i * 3) % provincias.length] ?? 'San José',
  saldo: ((i * 7919) % 450000) + (i % 4 === 0 ? 0 : 12500),
  alta: `2026-${String((i % 11) + 1).padStart(2, '0')}-${String((i * 5) % 27 + 1).padStart(2, '0')}`,
}));

export const estadoCliente: Record<
  EstadoCliente,
  { texto: string; tono: 'success' | 'danger' | 'primary' | 'neutral' }
> = {
  activo: { texto: 'Activo', tono: 'success' },
  moroso: { texto: 'Moroso', tono: 'danger' },
  prueba: { texto: 'En prueba', tono: 'primary' },
  baja: { texto: 'De baja', tono: 'neutral' },
};

export const provinciasCR = provincias;

export const paises = [
  { codigo: 'CR', nombre: 'Costa Rica' },
  { codigo: 'PA', nombre: 'Panamá' },
  { codigo: 'NI', nombre: 'Nicaragua' },
  { codigo: 'GT', nombre: 'Guatemala' },
  { codigo: 'SV', nombre: 'El Salvador' },
  { codigo: 'HN', nombre: 'Honduras' },
  { codigo: 'MX', nombre: 'México' },
  { codigo: 'CO', nombre: 'Colombia' },
  { codigo: 'ES', nombre: 'España' },
  { codigo: 'AR', nombre: 'Argentina' },
  { codigo: 'CL', nombre: 'Chile' },
  { codigo: 'PE', nombre: 'Perú' },
];

export const productos = [
  { id: 'p1', nombre: 'Teclado mecánico', categoria: 'Periféricos', precio: 45000, stock: 12 },
  { id: 'p2', nombre: 'Monitor 27"', categoria: 'Pantallas', precio: 189000, stock: 4 },
  { id: 'p3', nombre: 'Mouse inalámbrico', categoria: 'Periféricos', precio: 18500, stock: 30 },
  { id: 'p4', nombre: 'Audífonos con micrófono', categoria: 'Audio', precio: 32000, stock: 0 },
  { id: 'p5', nombre: 'Base para laptop', categoria: 'Accesorios', precio: 15900, stock: 18 },
  { id: 'p6', nombre: 'Cámara web HD', categoria: 'Video', precio: 38000, stock: 7 },
  { id: 'p7', nombre: 'Parlantes de escritorio', categoria: 'Audio', precio: 27500, stock: 9 },
  { id: 'p8', nombre: 'Hub USB-C', categoria: 'Accesorios', precio: 21000, stock: 25 },
];

const formatoColones = new Intl.NumberFormat('es-CR', {
  style: 'currency',
  currency: 'CRC',
  maximumFractionDigits: 0,
});
export const colones = (monto: number) => formatoColones.format(monto);

const formatoFecha = new Intl.DateTimeFormat('es-CR', { dateStyle: 'medium' });
export const fecha = (iso: string) => formatoFecha.format(new Date(`${iso}T12:00:00`));

/** Espera inventada, para mostrar estados de carga. */
export const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
