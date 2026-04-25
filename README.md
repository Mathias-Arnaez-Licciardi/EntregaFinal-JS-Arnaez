#  Tienda Online de Pádel — Entrega Final JavaScript

Proyecto final del curso de JavaScript. Se trata de una tienda online de productos de pádel con carrito de compras funcional, filtros, buscador y persistencia de datos.

##  Descripción

La aplicación permite a los usuarios explorar un catálogo de productos de pádel (paletas, paleteros y zapatillas), agregar artículos al carrito, modificar cantidades y finalizar la compra completando un formulario con sus datos personales.

## 🚀 Funcionalidades

- **Catálogo de productos** cargado desde un archivo `productos.json` mediante `fetch`
- **Filtro por categorías**: Paletas, Paleteros, Zapatillas
- **Buscador en tiempo real** por nombre o categoría
- **Ordenamiento** de productos por precio (menor a mayor, mayor a menor) y nombre (A-Z)
- **Carrito de compras** con posibilidad de:
  - Agregar productos con cantidad personalizada
  - Aumentar o disminuir unidades desde el carrito
  - Eliminar productos individuales
  - Vaciar el carrito completo
- **Persistencia** del carrito en `localStorage` (se mantiene al recargar la página)
- **Formulario de checkout** con validación de campos (nombre, email y dirección)
- **Notificaciones** con SweetAlert2 para las acciones del usuario
- **Carrusel** de imágenes en la sección hero con Bootstrap

##  Tecnologías utilizadas

| Tecnología | Uso |

| HTML5 | Estructura de la página y template de tarjetas |
| CSS | Estilos personalizados y diseño responsive |
| JavaScript | Lógica de la aplicación |
| Bootstrap 5.3 | Navbar, modal, grid, carrusel y utilidades |
| SweetAlert2 | Notificaciones y confirmaciones |
| Google Fonts | Tipografías|
| localStorage | Persistencia del carrito |
| Fetch API | Carga del JSON de productos |

##  Estructura del proyecto

   proyecto-padel

├── index.html
├── css/
│   └── estilos.css
├── js/
│   ├── carrito.js
│   └── productos.js
├── data/
│   └── productos.json
└── assets/
    └── img/
        ├── logo3.png
        ├── pala-siux.png
        ├── pala-adidas.webp
        └── (resto de imágenes)

##  Cómo usar el proyecto

1. Clonar o descargar el repositorio
2. Abrir el archivo `index.html` en un navegador

> ⚠️ Para que el `fetch` del JSON funcione correctamente, se recomienda correr el proyecto con un servidor local (por ejemplo, con la extensión **Live Server** de VS Code). Si se abre el HTML directamente desde el sistema de archivos, el proyecto cargará los productos desde el fallback incluido en el código.

##  Decisiones técnicas

- Se usó el patrón de **Custom Events** (`CustomEvent`) para comunicar los módulos `productos.js` y `carrito.js` sin acoplarlos directamente.
- El HTML usa un elemento `<template>` para renderizar las tarjetas de productos de forma dinámica, evitando repetir código HTML en JavaScript.
- El carrito se persiste en `localStorage` bajo la clave `carritopadel`, lo que permite mantener el estado entre sesiones.
- Se implementó un **fallback de productos** en `productos.js` por si el `fetch` falla, para que la aplicación siga funcionando en cualquier entorno.