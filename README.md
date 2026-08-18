# BYLYXZ Shop Bot Landing

Landing page moderna para presentar y vender BYLYXZ Shop Bot.

## Que necesitas

- Visual Studio Code
- Node.js LTS instalado
- Internet para cargar el video de fondo y descargar dependencias

## Como verla en VS Code

1. Extrae el ZIP.
2. Abre la carpeta de la landing en VS Code.
3. Abre la terminal de VS Code.
4. Instala dependencias:

```bash
npm install
```

5. Inicia la pagina:

```bash
npm run dev
```

6. Abre el link que salga en la terminal, normalmente:

```txt
http://localhost:5173
```

## Carrito

La pagina ya trae un carrito visual integrado:

- Selector de idioma: Espanol / English
- Selector de moneda: EUR, USD y MXN con simbolos visibles
- Bot completo: `50 euros`
- Instalacion del bot: `5 euros`
- Personalizacion de colores, logo y textos: `5 euros`
- Nuevas funciones a pedido: `5 euros`
- Hosting trimestral administrado: pendiente por definir y se confirma por Discord antes del pago

Por ahora el boton principal manda al servidor de Discord:

```txt
https://discord.com/invite/XtMMfb5CRf
```

Tambien incluye un boton para copiar el resumen del pedido y pegarlo en un ticket de compra.

La conversion de moneda usada en esta version es aproximada:

```txt
1 EUR = 1.1576 USD
1 EUR = 19.75 MXN
```

Cuando se vaya a publicar oficialmente, conviene revisar esa tasa y actualizarla en `src/App.tsx`.

## Editar contenido

El contenido principal esta en:

```txt
src/App.tsx
```

Puedes cambiar:

- Nombre del producto
- Textos de venta
- Boton de contacto
- Funciones incluidas
- Preguntas frecuentes

## Hosting

El hosting no esta incluido por defecto en el precio base. En la web aparece como servicio administrado trimestral pendiente, para revisarlo por Discord antes de cobrar. La idea es mantener el bot activo 24/7 sin entregar acceso directo al codigo o al proveedor de hosting.

## Crear version para publicar

Esta version ya esta configurada para el repositorio:

```txt
https://github.com/emy4400/LANDING-PAGE
```

La configuracion importante esta en `vite.config.ts`:

```ts
base: '/LANDING-PAGE/'
```

Para subirla desde cero a ese repositorio:

```bash
git init
git remote add origin https://github.com/emy4400/LANDING-PAGE.git
git branch -M main
git add .
git commit -m "Publica landing BYLYXZ Shop Bot"
git push -u origin main
```

Para publicar la pagina en GitHub Pages:

```bash
npm run deploy
```

Luego en GitHub:

1. Entra al repositorio `LANDING-PAGE`.
2. Ve a `Settings`.
3. Entra a `Pages`.
4. En `Source`, elige `Deploy from a branch`.
5. En `Branch`, elige `gh-pages`.
6. En carpeta, elige `/root`.
7. Guarda.

La pagina quedara en:

```txt
https://emy4400.github.io/LANDING-PAGE/
```

Para probar el build antes de publicar:

```bash
npm run build
```

Para actualizar despues:

```bash
git add .
git commit -m "Actualiza landing"
git push
npm run deploy
```
