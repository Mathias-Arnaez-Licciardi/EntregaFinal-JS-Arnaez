// productos.js — Carga, filtrado y renderizado de productos

document.addEventListener('DOMContentLoaded', () => {

    //  Referencias DOM 
    const estadoProductos      = document.getElementById('estado-productos');
    const contenedorProductos  = document.getElementById('contenedor-productos');
    const plantillaTarjeta     = document.getElementById('tarjeta-producto-template');
    const inputBuscar          = document.getElementById('buscarProducto');
    const formBusqueda         = document.getElementById('form-busqueda');
    const selectOrden          = document.getElementById('ordenarProductos');
    const enlacesCategoria     = document.querySelectorAll('.link-categoria');

    //  Estado
    let productos        = [];
    let categoriaActiva  = 'todos';
    let terminoBusqueda  = '';
    let ordenActual      = 'default';

    //  Fallback local (si fetch falla) 
    const productosFallback = [
        { id: 1,  nombre: "Paleta Siux Carbon",    categoria: "Paletas",    precio: 150, imagen: "./assets/img/pala-siux.png",              descripcion: "Ideal para control y potencia en partidos exigentes." },
        { id: 2,  nombre: "Paleta Adidas Carbon",  categoria: "Paletas",    precio: 85,  imagen: "./assets/img/pala-adidas.webp",           descripcion: "Ligera y cómoda para jugar con buena salida de bola." },
        { id: 3,  nombre: "Paleta Babolat Control",categoria: "Paletas",    precio: 110, imagen: "./assets/img/pala-babolat.jpg",           descripcion: "Pensada para quienes priorizan precisión en cada golpe." },
        { id: 4,  nombre: "Paleta Wilson Carbon",  categoria: "Paletas",    precio: 95,  imagen: "./assets/img/pala-wilson.png",            descripcion: "Buena opción para entrenar y mejorar técnica." },
        { id: 5,  nombre: "Paletero Bullpadel",    categoria: "Paleteros",  precio: 120, imagen: "./assets/img/paletero-bullpadel.jpg",     descripcion: "Espacioso y resistente para llevar todo el equipo." },
        { id: 6,  nombre: "Paletero Wilson",       categoria: "Paleteros",  precio: 130, imagen: "./assets/img/paletero_wilson_rojo.jpeg",  descripcion: "Diseño simple y cómodo para uso diario." },
        { id: 7,  nombre: "Paletero Adidas",       categoria: "Paleteros",  precio: 140, imagen: "./assets/img/paletero_adidas.png",        descripcion: "Con compartimentos para organizar mejor tus cosas." },
        { id: 8,  nombre: "Paletero Head",         categoria: "Paleteros",  precio: 150, imagen: "./assets/img/paletero_head.jpg",          descripcion: "Práctico y con buen espacio para viajes o entrenamientos." },
        { id: 9,  nombre: "Zapatillas Adidas",     categoria: "Zapatillas", precio: 120, imagen: "./assets/img/zapatillas-adidas.jpeg",     descripcion: "Pensadas para dar estabilidad en la pista." },
        { id: 10, nombre: "Zapatillas Bullpadel",  categoria: "Zapatillas", precio: 130, imagen: "./assets/img/zapatillas-bullpadel.jpeg",  descripcion: "Comodidad y agarre para partidos largos." },
        { id: 11, nombre: "Zapatillas Wilson",     categoria: "Zapatillas", precio: 140, imagen: "./assets/img/zapatillas-wilson.jpeg",     descripcion: "Buena amortiguación y diseño deportivo." },
        { id: 12, nombre: "Zapatillas Babolat",    categoria: "Zapatillas", precio: 150, imagen: "./assets/img/zapatillas-babolat.jpeg",    descripcion: "Diseñadas para acompañar movimientos rápidos." }
    ];

    //  Utilidades 

    function formatearPrecio(valor) {
        return `$${valor.toFixed(2)}`;
    }

    //  Carga desde JSON 

    async function cargarProductos() {
        try {
            const respuesta = await fetch('./productos.json');
            if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
            productos = await respuesta.json();
        } catch (error) {
            
            productos = productosFallback;
            mostrarNotificacion('Los productos se cargaron en modo local.', 'info');
        }

        renderizarProductos();

        
        document.dispatchEvent(new CustomEvent('productosListos', { detail: productos }));
    }

    //  Filtrado y ordenamiento 

    function filtrarProductos(lista) {
        let resultado = [...lista];

        if (categoriaActiva !== 'todos') {
            resultado = resultado.filter(p => p.categoria === categoriaActiva);
        }

        if (terminoBusqueda.trim() !== '') {
            const busqueda = terminoBusqueda.toLowerCase();
            resultado = resultado.filter(p =>
                p.nombre.toLowerCase().includes(busqueda) ||
                p.categoria.toLowerCase().includes(busqueda)
            );
        }

        switch (ordenActual) {
            case 'precio-asc':  resultado.sort((a, b) => a.precio - b.precio); break;
            case 'precio-desc': resultado.sort((a, b) => b.precio - a.precio); break;
            case 'nombre-asc':  resultado.sort((a, b) => a.nombre.localeCompare(b.nombre)); break;
        }

        return resultado;
    }

    //  Creación de tarjeta desde template

    function crearTarjetaProducto(producto) {
        const tarjeta = plantillaTarjeta.content.firstElementChild.cloneNode(true);

        const img = tarjeta.querySelector('img');
        img.src = producto.imagen;
        img.alt = producto.nombre;

        tarjeta.querySelector('.categoria').textContent   = producto.categoria;
        tarjeta.querySelector('h3').textContent           = producto.nombre;
        tarjeta.querySelector('.descripcion').textContent = producto.descripcion;
        tarjeta.querySelector('.precio').textContent      = formatearPrecio(producto.precio);

        tarjeta.dataset.id     = producto.id;
        tarjeta.dataset.precio = producto.precio;
        tarjeta.dataset.nombre = producto.nombre;
        tarjeta.dataset.imagen = producto.imagen;

        return tarjeta;
    }

    //  Renderizado 

    function renderizarProductos() {
        const filtrados = filtrarProductos(productos);
        contenedorProductos.innerHTML = '';

        if (filtrados.length === 0) {
            estadoProductos.textContent = 'No hay productos que coincidan con la búsqueda.';
            contenedorProductos.innerHTML = `
                <div class="alert alert-light border w-100">
                    Probá cambiando la búsqueda o la categoría.
                </div>`;
            return;
        }

        estadoProductos.textContent = `Mostrando ${filtrados.length} producto${filtrados.length === 1 ? '' : 's'}.`;
        filtrados.forEach(p => contenedorProductos.appendChild(crearTarjetaProducto(p)));
    }

    //  Notificación UX 

    function mostrarNotificacion(titulo, icono) {
        if (window.Swal) {
            Swal.fire({ title: titulo, icon: icono, timer: 1800, showConfirmButton: false, toast: true, position: 'top-end' });
        }
    }

    //  Eventos: categorías, búsqueda, orden 

    enlacesCategoria.forEach(enlace => {
        enlace.addEventListener('click', () => {
            enlacesCategoria.forEach(el => el.classList.remove('active'));
            enlace.classList.add('active');
            categoriaActiva = enlace.dataset.categoria;
            renderizarProductos();
        });
    });

    formBusqueda.addEventListener('submit', e => {
        e.preventDefault();
        terminoBusqueda = inputBuscar.value.trim();
        renderizarProductos();
    });

    inputBuscar.addEventListener('input', () => {
        terminoBusqueda = inputBuscar.value.trim();
        renderizarProductos();
    });

    selectOrden.addEventListener('change', () => {
        ordenActual = selectOrden.value;
        renderizarProductos();
    });

    

    document.addEventListener('agregarProducto', e => {
        try {
            const { id, cantidad } = e.detail;
            const producto = productos.find(p => p.id === id);
            if (!producto) throw new Error('Producto no encontrado');

            document.dispatchEvent(new CustomEvent('confirmarAgregarCarrito', {
                detail: { producto, cantidad }
            }));
        } catch (error) {
            mostrarNotificacion('No se pudo agregar el producto.', 'error');
        }
    });

    //  Evento: click en tarjeta (cantidad + agregar)

    contenedorProductos.addEventListener('click', e => {
        const tarjeta = e.target.closest('.tarjeta');
        if (!tarjeta) return;

        const id              = Number(tarjeta.dataset.id);
        const cantidadElement = tarjeta.querySelector('.cantidad');

        if (e.target.classList.contains('btn-mas')) {
            cantidadElement.textContent = Number(cantidadElement.textContent) + 1;
        }

        if (e.target.classList.contains('btn-menos')) {
            const actual = Number(cantidadElement.textContent);
            if (actual > 1) cantidadElement.textContent = actual - 1;
        }

        if (e.target.classList.contains('btn-agregar')) {
            const cantidad = Number(cantidadElement.textContent);
            document.dispatchEvent(new CustomEvent('agregarProducto', { detail: { id, cantidad } }));
            cantidadElement.textContent = 1;
        }
    });

    //  Inicio 
    cargarProductos();
});
