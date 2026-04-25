// carrito.js — Lógica del carrito, persistencia y finalización de compra

document.addEventListener('DOMContentLoaded', () => {

    //  Referencias DOM 
    const listaCarrito = document.getElementById('lista-carrito');
    const totalCarrito = document.getElementById('total-carrito');
    const contadorCarrito = document.getElementById('contador-carrito');
    const contadorProductos = document.getElementById('contador-productos');
    const btnVaciar = document.getElementById('vaciar-carrito');
    const btnFinalizar = document.getElementById('btn-finalizar-compra');
    const carritoVacio = document.getElementById('carrito-vacio');
    const inputNombre = document.getElementById('nombreCliente');
    const inputEmail = document.getElementById('emailCliente');
    const inputDireccion = document.getElementById('direccionCliente');

    //  Estado — se recupera de localStorage si existe
    let carrito = JSON.parse(localStorage.getItem('carritopadel')) || [];

    //  Persistencia

    function guardarCarrito() {
        localStorage.setItem('carritopadel', JSON.stringify(carrito));
    }

    //  Cálculos

    function calcularTotal() {
        return carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    }

    function calcularCantidadTotal() {
        return carrito.reduce((acc, item) => acc + item.cantidad, 0);
    }

    function formatearPrecio(valor) {
        return `$${valor.toFixed(2)}`;
    }

    //  Renderizado del carrito

    function actualizarCarrito() {
        listaCarrito.innerHTML = '';
        carritoVacio.style.display = carrito.length === 0 ? 'block' : 'none';

        carrito.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center gap-3';
            li.dataset.id = item.id;

            li.innerHTML = `
                <div class="d-flex align-items-center gap-3">
                    <img src="${item.imagen}" alt="${item.nombre}" width="55" height="55" class="rounded-3 img-carrito object-fit-cover">
                    <div>
                        <h6 class="mb-1">${item.nombre}</h6>
                        <small class="text-secondary">${formatearPrecio(item.precio)} c/u</small>
                        <div class="celda-cantidad">
                            <button class="btn-carrito btn-restar" type="button" aria-label="Disminuir">−</button>
                            <span class="fw-semibold">${item.cantidad}</span>
                            <button class="btn-carrito btn-sumar" type="button" aria-label="Aumentar">+</button>
                        </div>
                    </div>
                </div>
                <div class="text-end">
                    <div class="fw-bold mb-2">${formatearPrecio(item.precio * item.cantidad)}</div>
                    <button class="btn-quitar btn-eliminar-item" type="button" title="Eliminar producto">×</button>
                </div>
            `;

            listaCarrito.appendChild(li);
        });

        const total = calcularTotal();
        const cantidad = calcularCantidadTotal();

        totalCarrito.textContent = formatearPrecio(total);
        contadorCarrito.textContent = cantidad;
        contadorProductos.textContent = cantidad;

        guardarCarrito();
    }

    //  Operaciones del carrito

    function agregarAlCarrito(producto, cantidad) {
        const cantidadFinal = cantidad > 0 ? cantidad : 1;
        const existente = carrito.find(item => item.id === producto.id);

        if (existente) {
            existente.cantidad += cantidadFinal;
        } else {
            carrito.push({
                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: cantidadFinal,
                imagen: producto.imagen
            });
        }

        actualizarCarrito();
        mostrarNotificacion(`${producto.nombre} agregado al carrito`, 'success');
    }

    function modificarCantidad(id, cambio) {
        const item = carrito.find(p => p.id === id);
        if (!item) return;

        item.cantidad += cambio;
        if (item.cantidad <= 0) {
            carrito = carrito.filter(p => p.id !== id);
        }

        actualizarCarrito();
    }

    function eliminarProducto(id) {
        carrito = carrito.filter(item => item.id !== id);
        actualizarCarrito();
    }

    function vaciarCarrito() {
        carrito = [];
        actualizarCarrito();
    }

    //  Notificaciones UX

    function mostrarNotificacion(titulo, icono) {
        if (window.Swal) {
            Swal.fire({
                title: titulo,
                icon: icono,
                timer: 1400,
                showConfirmButton: false,
                toast: true,
                position: 'top-end'
            });
        }
    }

    //  Finalizar compra

    function finalizarCompra() {
        try {
            if (carrito.length === 0) {
                mostrarNotificacion('El carrito está vacío', 'warning');
                return;
            }

            const nombre = inputNombre.value.trim();
            const email = inputEmail.value.trim();
            const direccion = inputDireccion.value.trim();

            if (!nombre || !email || !direccion) {
                Swal.fire({
                    icon: 'error',
                    title: 'Faltan datos',
                    text: 'Completá nombre, email y dirección antes de finalizar.'
                });
                return;
            }

            const total = formatearPrecio(calcularTotal());

            Swal.fire({
                icon: 'success',
                title: '¡Compra realizada!',
                html: `
                    <p><strong>Cliente:</strong> ${nombre}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Dirección:</strong> ${direccion}</p>
                    <p><strong>Total:</strong> ${total}</p>
                    <p class="text-muted mt-2" style="font-size:0.85rem">Te enviaremos la confirmación por email.</p>
                `,
                confirmButtonText: 'Aceptar'
            }).then(() => {
                vaciarCarrito();

                inputNombre.placeholder = 'Ej: Martina López';
                inputEmail.placeholder = 'Ej: martina@gmail.com';
                inputDireccion.placeholder = 'Ej: Av. Corrientes 1234, CABA';
                inputNombre.value = '';
                inputEmail.value = '';
                inputDireccion.value = '';

                const modal = bootstrap.Modal.getInstance(document.getElementById('modalCarrito'));
                if (modal) modal.hide();
            });

        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Ocurrió un problema',
                text: 'No pudimos procesar tu compra. Intentá de nuevo.'
            });
        }
    }

    //  Eventos: botones del carrito

    listaCarrito.addEventListener('click', e => {
        const item = e.target.closest('li[data-id]');
        if (!item) return;

        const id = Number(item.dataset.id);

        if (e.target.classList.contains('btn-sumar')) modificarCantidad(id, 1);
        if (e.target.classList.contains('btn-restar')) modificarCantidad(id, -1);
        if (e.target.classList.contains('btn-eliminar-item')) eliminarProducto(id);
    });

    btnVaciar.addEventListener('click', () => {
        if (carrito.length === 0) return;
        vaciarCarrito();
        mostrarNotificacion('Carrito vaciado', 'info');
    });

    btnFinalizar.addEventListener('click', finalizarCompra);

    //  Evento desde productos.js: producto confirmado para agregar

    document.addEventListener('confirmarAgregarCarrito', e => {
        const { producto, cantidad } = e.detail;
        agregarAlCarrito(producto, cantidad);
    });

    //  Inicio: renderizar carrito guardado
    actualizarCarrito();
});
