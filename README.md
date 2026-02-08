# Miken's Steakhouse - Menú Digital

Este proyecto es una aplicación web moderna para un restaurante de carnes, construida con React y Vite.

## Características

- **Diseño Elegante**: Tema oscuro con acentos dorados, ideal para un steakhouse premium.
- **Categorías**: Filtrado por Cortes Premium, Guarniciones, Bebidas y Postres.
- **Carrito de Compras**: Funcionalidad completa para agregar, eliminar y modificar cantidades de productos.
- **Responsive**: Diseño adaptable a dispositivos móviles y escritorio.

## Tecnologías

- React 18
- Vite
- CSS Variables (Theming)
- Lucide React (Iconos - opcional, actualmente usando emojis/caracteres para simplicidad)

## Instalación y Ejecución

1. Clonar el repositorio o descargar el código.
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Estructura del Proyecto

- `src/components`: Componentes reutilizables (Header, ProductCard, Cart, etc.)
- `src/data`: Datos simulados del menú.
- `src/App.jsx`: Componente principal y gestión de estado.
- `src/index.css`: Estilos globales y variables de tema.

## Personalización

Para cambiar los colores o fuentes, edita las variables CSS en `src/index.css`.
Para modificar el menú, edita el archivo `src/data/products.js`.
