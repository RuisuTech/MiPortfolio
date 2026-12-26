# Jose Luis Guzman — Portafolio Web

Portafolio web profesional desarrollado con **React 19**, **TypeScript**, **Tailwind CSS 4** y **Vite 6**, con prerenderizado en build para SEO y visibilidad sin JavaScript.

## Tecnologías

- **Frontend:** React 19, TypeScript, Tailwind CSS 4, Vite 6
- **Componentes:** Lucide React (iconos)
- **Tests:** Vitest + React Testing Library
- **Estilo:** Dark/Light theme con variables CSS

## Estructura

```
src/
├── components/       # Componentes UI modulares
├── data/             # portfolioData.ts (datos centralizados)
├── types.ts          # Interfaces TypeScript
├── App.tsx           # Componente principal
├── entry-server.tsx  # Entrada SSR usada por el prerender
├── main.tsx          # Entry point (hidratación)
└── index.css         # Estilos globales y Tailwind
scripts/
├── prerender.mjs     # Inyecta el HTML renderizado en dist/index.html
└── verify-seo.mjs    # Verifica metadatos, contenido SSR y enlaces clave
public/
├── assets/mockups/   # Imágenes de proyectos
├── CV_Jose_Luis_Guzman.pdf
└── og-image.png
```

## Instalación

```bash
git clone https://github.com/RuisuTech/jose-luis-guzman-_-portafolio-web---ruisutech.git
cd jose-luis-guzman-_-portafolio-web---ruisutech
npm install
npm run dev
```

Abre http://localhost:3000

## Scripts

- `npm run dev` — Servidor de desarrollo
- `npm run build` — Build para producción con prerenderizado SSR
- `npm run preview` — Vista previa del build
- `npm run verify:seo` — Verifica metadatos SEO y HTML prerenderizado
- `npm run lint` — Verificación de código
- `npm run test` — Ejecutar tests
- `npm run test:run` — Tests en modo single-run

## Autor

**Jose Luis Guzman**
- GitHub: [@RuisuTech](https://github.com/RuisuTech)
- LinkedIn: [linkedin.com/in/ruisutech](https://www.linkedin.com/in/ruisutech)
- Web: [portfolio.ruisu.tech](https://portfolio.ruisu.tech/)
- Raíz: [ruisu.tech](https://ruisu.tech/)
