# Documentación Técnica del Portafolio

Esta documentación proporciona detalles profundos sobre la arquitectura, componentes y decisiones de diseño del proyecto.

## 🏗️ Arquitectura del Proyecto

El proyecto sigue la arquitectura de **Next.js App Router**.

### Estructura de Directorios

```
src/
├── app/                # Rutas de la aplicación (App Router)
│   ├── page.tsx       # Página principal (Landing page)
│   ├── layout.tsx     # Layout raíz (contiene fuentes y estilos globales)
│   └── globals.css    # Estilos globales de Tailwind
├── components/         # Biblioteca de componentes
│   ├── layout/        # Header, Footer, etc.
│   ├── sections/      # Secciones completas de la página (Hero, Skills, etc.)
│   └── ui/            # Componentes atómicos (Botones, Inputs, Cards) - Basados en Shadcn/Radix
├── lib/                # Utilidades
│   └── utils.ts       # Helpers para clases CSS (cn)
├── data/               # Datos estáticos (proyectos, educación, etc.)
└── hooks/              # Custom React Hooks
```

## 🧩 Sistema de Diseño y Componentes

El proyecto utiliza un sistema de componentes modular basado en **Radix UI** y estilizado con **Tailwind CSS**.

- **Accesibilidad**: Los componentes de Radix UI garantizan navegación por teclado y soporte para lectores de pantalla.
- **Estilos**: Se utiliza `tailwind-merge` y `clsx` para manejar clases condicionales de manera eficiente.
- **Iconografía**: `lucide-react` provee iconos SVG ligeros y consistentes.

### Gestión de Imágenes

Las imágenes se alojan en el directorio `public/images` y se clasifican por sección:

- `public/images/profile`: Fotos de perfil.
- `public/images/projects`: Capturas de pantalla o logos de proyectos.
- `public/images/education`: Logos de instituciones o certificados.
- `public/images/tech`: Logos de tecnologías (si no son SVG).

## 📦 Gestión de Estado y Formularios

- **Formularios**: `react-hook-form` junto con inform `zod` para validación de esquemas.

## 🌐 Despliegue (Firebase App Hosting)

El archivo `apphosting.yaml` controla la configuración del entorno serverless.
El proyecto está optimizado para escalar automáticamente.

### Comandos de Build

El script de build (`npm run build`) genera una versión de producción optimizada de Next.js.
