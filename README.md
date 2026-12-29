# I Ching · El Oráculo Chino

Portal web construido con **Next.js (App Router)**, **React**, **TypeScript** y **Tailwind CSS** para integrar cuatro módulos independientes del I Ching bajo una pantalla principal con cuatro monedas chinas interactivas.

## Módulos

- **I Ching y Jung** (`/iching-jung`): oráculo, 64 hexagramas ilustrados y psicología profunda (moneda dorada destacada).
- **Mesa Ritual** (`/mesa-ritual`): lanzamiento de monedas y construcción del hexagrama.
- **Espejo de Mutaciones** (`/espejo-mutaciones`): lectura de hexagramas y transformaciones.
- **Ciclo de las Estaciones** (`/ciclo-estaciones`): relación entre los ciclos del I Ching y el ritmo del tiempo.

## Estructura del proyecto

```text
/reference                  # Archivos HTML y documentos originales de referencia
/public/modulos/            # HTML autocontenidos cargados en iframes (iching-jung.css es Tailwind compilado localmente)
/public/hexagramas/         # Ilustraciones 1.png ... 64.png del módulo I Ching y Jung
/src/app/page.tsx           # Portal principal con las 4 monedas
/src/app/iching-jung/       # Módulo I Ching y Jung
/src/app/mesa-ritual/       # Módulo Mesa Ritual
/src/app/espejo-mutaciones/ # Módulo Espejo de Mutaciones
/src/app/ciclo-estaciones/  # Módulo Ciclo de las Estaciones
/src/components/            # Componentes compartidos
```

## Desarrollo local

Instalar dependencias:

```bash
npm install
```

Levantar el servidor de desarrollo:

```bash
npm run dev
```

Compilar para producción:

```bash
npm run build
```

Recompilar el CSS local del módulo `I Ching y Jung` (sin dependencia de CDN):

```bash
npx tailwindcss -c tailwind.modulos.config.cjs -i tailwind.modulos.input.css -o public/modulos/iching-jung.css --minify
```

## Despliegue

El proyecto está listo para desplegarse en **Vercel** (y también puede alojarse en GitHub como repositorio). En Vercel, basta con importar el repositorio y usar la configuración por defecto de Next.js.
