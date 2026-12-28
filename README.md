# I Ching · El Oráculo Chino

Portal web construido con **Next.js (App Router)**, **React**, **TypeScript** y **Tailwind CSS** para integrar tres módulos independientes del I Ching bajo una pantalla principal con tres monedas chinas interactivas.

## Módulos previstos

- **Mesa Ritual** (`/mesa-ritual`): lanzamiento de monedas y construcción del hexagrama.
- **Espejo de Mutaciones** (`/espejo-mutaciones`): lectura de hexagramas y transformaciones.
- **Ciclo de las Estaciones** (`/ciclo-estaciones`): relación entre los ciclos del I Ching y el ritmo del tiempo.

## Estructura del proyecto

```text
/reference                  # Archivos HTML originales de referencia (se agregan manualmente)
/src/app/page.tsx           # Portal principal con las 3 monedas
/src/app/mesa-ritual/       # Módulo Mesa Ritual
/src/app/espejo-mutaciones/ # Módulo Espejo de Mutaciones
/src/app/ciclo-estaciones/  # Módulo Ciclo de las Estaciones
/src/components/            # Componentes compartidos (ej. botón de regreso al inicio)
```

## Siguiente paso

**Colocar los 3 archivos HTML originales dentro de la carpeta `/reference`.**

Una vez ubicados allí, se usará su contenido como base para integrar la lógica y la interfaz de cada módulo en su ruta correspondiente.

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

## Despliegue

El proyecto está listo para desplegarse en **Vercel** (y también puede alojarse en GitHub como repositorio). En Vercel, basta con importar el repositorio y usar la configuración por defecto de Next.js.
