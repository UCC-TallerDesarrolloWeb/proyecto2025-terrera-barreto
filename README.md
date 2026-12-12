# Mmmenú — Proyecto 2025

## Información del proyecto

- [Descripción del proyecto](#descripción-del-proyecto)
- [Autores](#autores)
- [Enlace al sitio](#enlace-al-sitio)
- [Contenido de la página](#contenido-de-la-página)
- [Tecnologías utilizadas](#tecnologías-utilizadas)

---

## Descripción del proyecto

### Mmmenú

Nuestro proyecto de página web llamado **Mmmenú** consiste en una página de envíos de pizza.

## Autores

| Nombre   | Apellido |
|----------| -------- |
| Luciano  | Barreto  |
| Athina   | Terrera  |

---

## Enlace al sitio

GitHub Pages: https://ucc-tallerdesarrolloweb.github.io/proyecto2025-terrera-barreto/

## Contenido de la página

- **Header:** Nombre de la página, logo, botón hacia el carrito y menú.
- **Home:** Página de inicio y catálogo de productos.
- **Carrito:** Información de compra y datos del cliente.
- **Footer:** Información de contacto.

---

## Tecnologías utilizadas

| Tecnología       | Descripción                             |
| ---------------- | --------------------------------------- |
| **HTML5**        | Estructura de la página                 |
| **CSS3**         | Estilos y diseño responsivo             |
| **JavaScript**   | Interactividad                          |
| **GitHub Pages** | Publicación del sitio                   |
| **VS Code**      | Editor de desarrollo                    |
| **Figma**        | Desarrollo de mockup (desktop y mobile) |

## Índice

- [Primera entrega (Vanilla)](#primera-entrega-vanilla)
    - [Descripción](#descripción)
    - [Autores](#autores)
    - [Enlace al sitio](#enlace-al-sitio)
    - [Contenido](#contenido)
    - [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Segunda entrega (React + JavaScript)](#segunda-entrega-react--javascript)
    - [Resumen](#resumen)
    - [Stack técnico](#stack-técnico)
    - [Estructura del proyecto](#estructura-del-proyecto)
    - [Funcionalidades principales](#funcionalidades-principales)
    - [Rutas y navegación](#rutas-y-navegación)
    - [Estado, persistencia y datos](#estado-persistencia-y-datos)
    - [Estilos y UI](#estilos-y-ui)
    - [Scripts](#scripts)
    - [Cómo ejecutar](#cómo-ejecutar)
    - [Build y previsualización](#build-y-previsualización)
    - [Notas técnicas](#notas-técnicas)
    - [Cambios destacados entre entregas](#cambios-destacados-entre-entregas)

---

## Primera entrega (Vanilla)

### Descripción
**Mmmenú** es una página web de envíos de pizza (catálogo + carrito + formulario de compra).

### Autores
| Nombre  | Apellido |
|---------|----------|
| Luciano | Barreto  |
| Athina  | Terrera  |

### Enlace al sitio
GitHub Pages: https://ucc-tallerdesarrolloweb.github.io/proyecto2025-terrera-barreto/

### Contenido
- **Header:** Nombre, logo, acceso a carrito y menú.
- **Home:** Catálogo de productos.
- **Carrito:** Selección de productos y datos del cliente.
- **Footer:** Información de contacto.

### Tecnologías utilizadas
| Tecnología       | Descripción                      |
|------------------|----------------------------------|
| **HTML5**        | Estructura de la página          |
| **CSS3**         | Estilos y diseño responsivo      |
| **JavaScript**   | Interactividad                   |
| **GitHub Pages** | Publicación                      |
| **VS Code**      | Editor                           |
| **Figma**        | Mockup (desktop y mobile)        |

---

## Segunda entrega (React + JavaScript)

### Resumen
Reimplementación de **Mmmenú** como **SPA** con **React + JavaScript (JSX)** y **Vite**. El estado global del carrito se maneja con **Zustand** (con `persist` en `localStorage`), la navegación con **React Router**, los estilos con **SASS (SCSS)** y el historial de compras se persiste en `localStorage`.

### Stack técnico

**Lenguajes**
- JavaScript (ES202x + JSX)

**Frameworks / Librerías**
- React **19**
- React DOM **19**
- React Router DOM **7**
- Zustand **5** (store + `persist`)
- react-icons **5**

**Herramientas**
- Vite **7**
- SASS
- json-server (API mockeada)
- ESLint

### Estructura del proyecto
/src
- /api             # fetchProducts (servicio mockeado con json-server)
- /assets/imagenes # imágenes de productos y UI
- /components      # UI reutilizable (Button, Input, ProductCard, Badge, Typography, etc.)
- /context         # CartUIContext (abrir/cerrar carrito con useContext)
- /data            # db.json (datos de productos para json-server)
- /layout          # PageLayout con Header, Footer y Outlet
- /pages           # Home, Purchases, Legal
- /store           # cartStore.js (Zustand + persist)
- /styles          # index.scss, components.scss, pages.scss
- /utils           # purchasesStorage.js (historial) y productImages.js (imágenes)
- /__tests__       # Tests de componentes (Jest + React Testing Library)
- App.jsx
- main.jsx

### Funcionalidades principales

- **Catálogo**
    - Datos servidos por la API mockeada (`json-server` con `src/data/db.json`) y consumidos con `fetch` + `async/await` desde `src/api/products.js`.
    - Render dinámico con `ProductCard`.
    - Imágenes resueltas con `import.meta.glob` desde `/src/assets/images`.

- **Selector de tamaño**
    - Opciones **S/M/L** por producto.
    - Estado local por card; estilo con la clase `size--selected`.
    - Precio dinámico según tamaño.

- **Carrito (overlay)**
    - Abrir/cerrar desde el **Header** usando `CartUIContext`.
    - Acciones: **agregar**, **inc** (sumar), **dec** (restar y remover al llegar a 0), **vaciar**.
    - Cálculos en `Cart`: **Subtotal**, **Impuestos 5%**, **Total**.
    - Badge en el Header con la **cantidad total** de ítems.

- **Formulario de compra**
    - Campos: **nombre y apellido**, **dirección**, **método de pago** (efectivo/tarjeta).
    - Validación en tiempo real con `onChange` y mensajes de error accesibles (`aria-invalid`, `aria-describedby`, `role="alert"`).
    - `submit` → guarda la compra con `addPurchase`, limpia el carrito y cierra el overlay.

- **Historial de compras** (`/purchases`)
    - Lectura con `readPurchases`.
    - Grid responsive (1, 2 o 3 columnas según ancho).
    - Muestra ítems (nombre, tamaño, cantidad, precios) y totales.
    - Si se compra estando en `/purchases`, se recarga la página para reflejar el nuevo registro.

### Rutas y navegación
- **React Router** con las rutas `/`, `/purchases` y `/legal/:slug`.
- `Outlet` en `PageLayout` para renderizar las rutas hijas.
- El botón derecho del Header alterna **“Compras” ↔ “Home”** según `pathname`.
- El logo del Header navega al inicio.

### Estado, persistencia y datos
- Carrito global con **Zustand + persist** (key `cart` en `localStorage`).
- Historial de compras en `localStorage` (key `purchases`).
- Datos de productos en `src/data/db.json`, servidos por `json-server` en `http://localhost:4000`.

### Estilos y UI
- **SASS (SCSS)** organizado en `index.scss`, `components.scss` y `pages.scss`.
- Componentes reutilizables con variantes por clases (ej.: `Button` con `btn--white` y `btn--border`).
- Tipografías **Inter**, **Poppins** y **Bevan**.
- Diseño responsive en grillas y controles.

### Scripts
| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo (Vite) |
| `npm run build` | Build de producción |
| `npm run preview` | Previsualización del build |
| `npm run lint` | Análisis con ESLint |
| `npm run test` | Ejecuta los tests con Jest |
| `npm run test:watch` | Ejecuta los tests en modo watch |

### Cómo ejecutar
1. Instalar dependencias:
```bash
npm install
```
2. Levantar la API mockeada (terminal 1):
```bash
npx json-server --watch src/data/db.json --port 4000
```
3. Levantar el servidor de desarrollo (terminal 2):
```bash
npm run dev
```

### Build y previsualización
```bash
npm run build
npm run preview
```

### Notas técnicas
- La API se configura con `VITE_API_URL` y por defecto usa `http://localhost:4000`.
- El carrito se rehidrata ante cambios de `localStorage` en otras pestañas.
- Los estilos están en archivos SCSS (sin estilos incrustados).

### Cambios destacados entre entregas
- Migración de HTML/CSS/JS vanilla a una **SPA** con React + Vite.
- Estado global del carrito con **Zustand** y persistencia.
- Navegación con **React Router** y `Outlet`.
- Estilos migrados de CSS a **SASS/SCSS**.
- Validaciones en tiempo real y accesibles.
- Nuevas páginas de historial (`/purchases`) y legales (`/legal/:slug`).
