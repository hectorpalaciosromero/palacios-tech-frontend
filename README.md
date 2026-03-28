<div align="center">
  <img src="docs/showcase-1.png" alt="Palacios Tech Banner" width="100%" style="border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 20px;" />

  # 💻 PALACIOS TECH
  **Tu eCommerce de Tecnología de Última Generación**

  <p align="center">
    Una plataforma eCommerce moderna, desarrollada desde cero aplicando principios de <b>Clean Architecture</b>, un diseño UI/UX premium y un motor de estado altamente optimizado.
  </p>

  <p align="center">
    <a href="https://tu-enlace-demo.com" target="_blank">
      <img src="https://img.shields.io/badge/Ver_Demo_en_Vivo-FF4B4B?style=for-the-badge&logo=vercel&logoColor=white" alt="Demo en Vivo" />
    </a>
  </p>

  <!-- Tecnologías -->
  <div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; margin-top: 15px; margin-bottom: 25px;">
    <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Zustand-Black?style=for-the-badge&logo=react&logoColor=white" alt="Zustand" />
    <img src="https://img.shields.io/badge/React_Router_7-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router 7" />
    <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Vite_8-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  </div>

  <p>
    <a href="#-sobre-el-proyecto">Proyecto</a> •
    <a href="#-características-y-arquitectura-profunda">Características</a> •
    <a href="#-demostraci%C3%B3n-visual">Interfaz</a> •
    <a href="#-instalaci%C3%B3n-local">Instalación</a> •
    <a href="#-roadmap-y-futuro-hacia-full-stack">Roadmap</a>
  </p>
</div>

---

## 🎯 Sobre el Proyecto

**Palacios Tech** no es solo una plantilla de tienda virtual, es una **demostración técnica (*Proof of Concept*) de nivel avanzado**. El objetivo de este proyecto es evidenciar el dominio en la construcción de ecosistemas frontend complejos solucionando problemas reales de rendimiento, escalabilidad y gestión de estado.

A diferencia de proyectos comunes, **Palacios Tech prescinde totalmente de galerías de componentes de terceros** (como Material-UI, Chakra UI o Shadcn). En su lugar, cuenta con un **Design System propio** enteramente fabricado con Tailwind CSS (`clsx` + custom utilities). Esto garantiza un peso mínimo del *bundle*, control absoluto del DOM y un rendimiento de hasta 60 FPS en micro-interacciones.

---

## 🚀 Características y Arquitectura Profunda

El proyecto ha sido desglosado funcionalmente en módulos de alta cohesión. A continuación se detalla mecánicamente su valor técnico:

### 🧠 1. Gestión de Estado Global Avanzada (Zustand + Persist)
El flujo de datos se maneja a través de múltiples almacenes segregados mediante **Zustand**, sincronizando todos los cambios en memoria bidireccionalmente con `localStorage`:
* **`cart.store.ts`**: Lógica transaccional pura (cálculos de subtotal, sumatorias y remoción).
* **`auth.store.ts`**: Simulación asíncrona de autenticación y persistencia de sesión JWT-like.
* **`wishlist.store.ts`**: Toggle en tiempo real para lista de deseos.
* **`orders.store.ts`**: Historial de órdenes de compra inmutables tras finalizar el *Checkout*.

### ⚡ 2. Motor de Filtrado de Alta Frecuencia (`useProductFilters`)
La página de tienda (`ShopPage`) procesa cientos de productos locales sin degradación de rendimiento.
* **Cascada de Filtros**: Búsqueda por texto, rangos numéricos de precio, arreglo de categorías y marcas. Funciona mediante un `useMemo` anidado que prioriza operaciones de filtrado rápido y de ordenamiento complejo (`sortProducts`).
* **Debounce Custom**: Uso exhaustivo del hook `useDebounce` para prevenir *re-renders* catastróficos mientras el usuario teclea comandos de búsqueda velozmente.

### 🧩 3. Sistema de Vistas Paralelas (*Code Splitting*)
El archivo de enrutamiento (`routes/index.tsx`) implementa **React Router v7** con componentes `lazy` cargados dinámicamente:
* **Suspense & Esqueletos**: Mientras los "chunks" (trozos de JavaScript) de una vista compleja (Ej. `ProductDetailPage`) viajan en la red, la interfaz proyecta indicadores de carga y `<Skeleton/>` construidos a medida para evitar el "Flash of Unstyled Content" (FOUC).

### 🎨 4. Experiencia de Usuario y UI
* Componentes base como `QuantitySelector`, `Rating` interactivo, `EmptyState` y `Button` han sido fabricados desde cero (`src/components/ui/`).
* Feedback inmediato al usuario inyectado con **Framer Motion** para transiciones fluidas de enrutamiento y micro-interacciones.
* Notificaciones tipo "Toast" contextuales distribuidas sin obstrucción mediante **Sonner**.

---

## 📸 Demostración Visual

<div align="center">
  <img src="docs/showcase-2.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <img src="docs/showcase-3.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <br><br>
  <img src="docs/showcase-4.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <img src="docs/showcase-5.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <br><br>
  <img src="docs/showcase-6.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <img src="docs/showcase-7.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
</div>

---

## 🏗️ Estructura del Código

El repositorio respeta firmemente el patrón **Separation of Concerns (SoC)**, manteniéndose desacoplado y predecible.

<details open>
<summary><b>📂 Desplegar para explorar el árbol del directorio</b></summary>
<br>

```text
src/
├── assets/              # Archivos estáticos e imágenes base
├── components/          # Elementos visuales modulares
│   ├── common/          # Componentes compuestos de Negocio (ProductCard, CategoryCard)
│   ├── layout/          # Estructuras maestras (Navbar funcional con contadores, Footer)
│   └── ui/              # Componentes base del Design System (Button, Badge, Skeleton)
├── data/                # Base de datos simulada y jerarquía de modelos exportable
├── hooks/               # Custom Hooks lógicos (useProductFilters, useDebounce)
├── pages/               # Agrupación funcional (ShopPage, AccountPage, CheckoutSuccess)
├── routes/              # Mapeo general del enrutador centralizado y Fallbacks
├── store/               # Zustand multi-store en dominios independientes (Auth, Cart, Orders)
├── types/               # Reglas estrictas, discriminación e interfaces TS puras
└── utils/               # Formateadores numéricos de divisa, limpiadores y constructores CSS
```
</details>

---

## 💻 Instalación Local

Inicia de forma casi instantánea este entorno local en tu equipo impulsado por `Vite`.

**1. Clonar el repositorio**
```bash
git clone https://github.com/hectorpalaciosromero/palacios-tech-frontend.git
cd palacios-tech-frontend
```

**2. Instalar dependencias puras**
```bash
npm install
```

**3. Desplegar el entorno local (*Hot Reloading*)**
```bash
npm run dev
```
> 👉 Accede desde tu navegador en `http://localhost:5173`

---

## 🛣️ Roadmap y Futuro (Hacia Full-Stack)

El Frontend actual es estable y opera transaccionalmente como cliente agnóstico. El objetivo definitivo es migrar el control operacional a un servidor backend dedicado:

- [ ] **Base de Datos Dinámica:** Reemplazar `src/data` y la persistencia local de estado en favor de conexiones CRUD mediante ORM y una base robusta (Ej. Supabase / Prisma + PostgreSQL).
- [ ] **Pasarela Financiera:** Eliminar el flujo de autorización simulado e integrar **Stripe SDK** para asegurar validaciones PCI reales de tarjeta de crédito/débito en la pasarela.
- [ ] **Autenticación (JWT):** Refactorizar el store de `auth.store.ts` para enviar credenciales reales, manejar los Access Tokens y proteger los enrutadores (`pages/AccountPage`) con persistencia en *cookies* *HttpOnly*.
- [ ] **CMS y Admin Dashboard:** Proveer un backoffice para añadir descripciones largas de nuevos productos, configurar banners y controlar las métricas del pipeline de ventas.

---

<div align="center">
  
  Hecho con pasión, dedicación y el infaltable ☕ por<br>
  **[Héctor Palacios](https://github.com/hectorpalaciosromero)**
  <br>
  [![LinkedIn](https://img.shields.io/badge/LinkedIn-0077b5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hectorpalaciosromero/)
  [![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hectorpalaciosromero)

  <br><br>
  <img src="docs/coffee.gif" width="100%" alt="Coffee Animation" style="margin-top: 10px; margin-bottom: 20px;" />
</div>

---
