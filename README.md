# Portafolio Web - Moisés Ibáñez

Sitio web y portafolios desarrollados con [Astro](https://astro.build), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com) y [Framer Motion](https://www.framer.com/motion/).

El repositorio contiene **dos portafolios diferenciados por ruta**:

1. **Portafolio para Clientes (`/` y `/en`)**:
   - `portafolio.moisesibanez.me/`
   - Orientado a la captación de clientes y venta de servicios de desarrollo y diseño web.
   - Catálogo interactivo de muestras y diseños web (E-commerce, Landing pages, Sitios Corporativos, Plataformas).
   - Beneficios, proceso paso a paso y cotizador directo con WhatsApp y correo.

2. **Portafolio de Desarrollador (`/dev` y `/en/dev`)**:
   - `portafolio.moisesibanez.me/dev`
   - Orientado a perfil técnico e ingeniería de software (proyectos técnicos, experiencia laboral, CV descargable, stack tecnológico y contacto).

---

## 🚀 Estructura de Rutas

```text
src/pages/
├── index.astro        # Portafolio Clientes (ES) -> /
├── en/
│   ├── index.astro    # Portafolio Clientes (EN) -> /en
│   └── dev.astro      # Portafolio Desarrollador (EN) -> /en/dev
├── dev/
│   ├── index.astro    # Portafolio Desarrollador (ES) -> /dev
│   └── en.astro       # Portafolio Desarrollador (EN) -> /dev/en
```

---

## 🧞 Comandos

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo local en `http://localhost:4321` |
| `npm run build` | Compila el sitio estático para producción en `./dist/` |
| `npm run preview` | Previsualiza el build de producción localmente |
