# Demo del UI kit @frantsiles

Pantallas de una app real armadas **solo** con los paquetes publicados en npm del UI kit
accesible [`@frantsiles/components`](https://www.npmjs.com/package/@frantsiles/components).
Sirven para probar el kit como lo usaría cualquier app y para encontrar qué componentes faltan.

**En vivo:** https://frantsiles.github.io/react-ui-kit-demo/

## Pantallas

| Sección | Qué prueba |
| --- | --- |
| Registro | Validación al enviar, resumen de errores con enlaces, foco en el primer error, contraseña con fortaleza |
| Perfil | Foto con `FileUpload` y vista previa, contador de caracteres, `Multiselect`, opciones plegadas |
| Checkout por pasos | `Stepper` con validación por paso, pasos con error, `DatePicker` con días no disponibles |
| Búsqueda y filtros | Filtros al instante, filtros activos como `Tag`, orden, cambio de vista, aviso del número de resultados |
| Ajustes | `Tabs`, interruptores que se aplican al instante, densidad, `AlertDialog` para borrar la cuenta |
| Panel de clientes | `DataGrid` con búsqueda, filtros, orden, paginación, selección, acciones masivas y deshacer |
| Ficha de cliente | Pestañas, edición en `Drawer`, historial, `Tree` de archivos y subida de documentos |
| Inicio de sesión y recuperar contraseña | Pantallas sin esqueleto, error de credenciales, código de un solo uso |
| Estados de pantalla | Cargando, con datos, vacío, error y sin permisos; avisos, toasts, tooltip y popover |
| **Componentes faltantes** | Lo que el kit no tiene todavía (hoy, nada) y lo que ya se incorporó, con dónde se usa |

Tema (claro, oscuro, alto contraste) e idioma de los componentes (español, inglés) se cambian
en «Preferencias», arriba.

## Componentes faltantes

La lista vive en [`src/demo/faltantes.ts`](src/demo/faltantes.ts) y se ve en la página
[Componentes faltantes](https://frantsiles.github.io/react-ui-kit-demo/#/faltantes). Cada
pantalla muestra con un aviso los que le hicieron falta. Al agregar un componente al kit:

1. Sube la versión de `@frantsiles/*` en `package.json`.
2. Reemplaza la alternativa por el componente nuevo.
3. Pasa su entrada de `faltantes` a `incorporados` en `faltantes.ts`, con las pantallas donde se usa.

Desde `0.1.0-beta.2` la lista está vacía: el kit incorporó los 15 faltantes (la Fase 8 de su
ROADMAP) y la demo los usa.

## Desarrollo

Node 24.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tipa y compila en dist/
```

La navegación usa el hash (`#/panel`) y las rutas de los archivos son relativas, así que
`dist/` funciona en cualquier carpeta, como la de GitHub Pages.

## Publicación

Cada push a `main` compila y publica en GitHub Pages
([`.github/workflows/pages.yml`](.github/workflows/pages.yml)).

## Licencia

MIT. Los datos son inventados.
