<div align="center">

# 💻 PALACIOS TECH
**Tu eCommerce de Tecnología**

<p align="center">
  Plataforma desarrollada desde cero fundamentada en patrones modernos de React, Clean Architecture y un diseño UI/UX altamente funcional.
</p>

<!-- Badges -->
<div style="display: flex; justify-content: center; gap: 10px; margin-top: 15px; margin-bottom: 25px;">
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Zustand-Black?style=for-the-badge&logo=react&logoColor=white" alt="Zustand" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
</div>

<br>

</div>

---

## 🎯 Sobre el Proyecto

**Palacios Tech** es una demostración técnica avanzada enfocada en la construcción de una tienda virtual moderna. El proyecto prescinde por completo de bibliotecas de componentes prefabricadas (como Material-UI), optando en su lugar por desarrollar un **sistema de diseño propio (Design System)** estructurado sobre Tailwind CSS. El objetivo principal es la aplicación estricta de arquitecturas limpias, gestión de estado global sumamente eficiente y la resolución de problemas comunes en el ecosistema Frontend.

---

## 📸 Demostración Visual de la Interfaz

<div align="center">
  <img src="docs/showcase-1.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <img src="docs/showcase-2.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <br><br>
  <img src="docs/showcase-3.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <img src="docs/showcase-4.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <br><br>
  <img src="docs/showcase-5.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <img src="docs/showcase-6.png" width="49%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <br><br>
  <img src="docs/showcase-7.png" width="98.5%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
</div>

---

##  Detalles Técnicos Refinados

| Característica | Descripción de la Implementación |
| :--- | :--- |
|  **UI System a Medida** | La base de componentes (`Button`, `Skeleton`, `Input`) está fabricada desde el cimiento con Tailwind CSS, garantizando así un peso mínimo, control absoluto del CSS generado y una identidad visual inigualable. |
|  **Gestión Centralizada** | La pesada lógica del carrito, filtrado y perfiles es orquestada globalmente por `Zustand`. La información sobrevive a los reinicios del navegador de forma subyacente mediante la sincronización automática con el `localStorage`. |
|  **Rendimiento Máximo** | El motor de filtros procesa búsquedas implementando el patrón `debounce` a través de Custom Hooks nativos. Esto neutraliza llamadas y re-renders catastróficos mientras el usuario teclea e interactúa a gran velocidad. |
|  **Micro-interacciones** | Integración estructural con `framer-motion` para inyectar transiciones de vista inmersivas, renderizados en cascada super suaves y un feedback visual moderno 100% receptivo. |

---

##  Entorno de Desarrollo (Local)

El proyecto está orquestado con **Vite** para ofrecer una velocidad de compilación casi instantánea (HMR).

```bash
# 1. Clonar este repositorio
git clone https://github.com/hectorpalaciosromero/palacios-tech-frontend.git

# 2. Entrar a la carpeta raíz e instalar todas las paqueterías Node
cd palacios-tech && npm install

# 3. Encender el servidor local de desarrollo ultra-rápido
npm run dev
```

---

<details>
<summary><b>📂 Desplegar para ver la Arquitectura (Separation of Concerns)</b></summary>
<br>

El repositorio está organizado jerárquicamente para prevenir problemas de escalabilidad y prevenir la degradación del código (*Spaghetti Code*):

```text
src/
├── components/          # Elementos modulares
│   ├── common/          # Layouts compartidos (Card Containers, Grids)
│   ├── layout/          # Esqueletos principales (Mega-Navegador, Footer)
│   └── ui/              # Átomos funcionales del Design System (Botón puro)
├── hooks/               # Lógica de abstracción pura (Manejadores asíncronos)
├── store/               # Reductores de estado Zustand por dominio funcional
├── pages/               # Agrupaciones de vista pasadas al enrutador React Router
├── types/               # Reglas y blindaje estricto de TypeScript
└── utils/               # Formateadores matemáticos y lógicos
```
</details>

---

## 📋 Evolución: Roadmap hacia el **Full-Stack**

El objetivo inminente es transicionar esta *Single Page Application* Front-End hacia una verdadera plataforma comercial operando con un robusto servidor en tiempo real. 

- [ ] **Desarrollo Backend & DB:** Desechar el `localStorage` en favor de un servidor remoto estructurado con **Node.js, Express y PostgreSQL** (alimentado por Prisma ORM) o utilizando abstracciones *Cloud Serverless* modernas como Supabase.
- [ ] **Checkout Genuino:** Sustituir la pasarela simulada acoplando finalmente a ecosistema SDK de transacciones bancarias (Stripe API o procesadores de pago locales).
- [ ] **Autenticación Blindada:** Implementar un Login protegido por `JWT` (JSON Web Tokens) contra bases de datos encriptadas para asegurar las rutas e integrando proveedores estándar como Clerk/Auth0.
- [ ] **Panel Administrativo (Admin):** Modelar, diseñar y programar el área gráfica privada de empleados donde la gerencia pueda visualizar gráficas, ventas históricas y dar de alta/baja productos dinámicamente.

---

<div align="center">
  
  Escrito, diseñado y programado con pasión arquitectónica por <br>
  **[Héctor Palacios](https://github.com/hectorpalaciosromero)**
  
  <br><br>
  
  [![LinkedIn](https://img.shields.io/badge/LinkedIn-0077b5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hectorpalaciosromero/)
  [![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hectorpalaciosromero)
  
</div>
