document.addEventListener("DOMContentLoaded", () => {
    const listaCarrito = document.querySelector(".carrito-items");
    const carritoTotalElement = document.getElementById("carrito-total");
    const btnVaciar = document.getElementById("vaciar-carrito");

    function renderizarCarrito() {
        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        listaCarrito.innerHTML = "";

        if (carrito.length === 0) {
            listaCarrito.innerHTML = "<h2>Tu carrito está vacío 😢</h2>";
            carritoTotalElement.textContent = "$ 0.00";
            return;
        }

        let totalGeneral = 0;

        carrito.forEach((item, index) => {
            const precioNumerico = parseFloat(item.precio);
            const subtotal = precioNumerico * item.cantidad;
            totalGeneral += subtotal;

            const itemHTML = `
                <li class="carrito-item">
                    <div class="carrito-item-detalles">
                        <img src="${item.imgSrc}" class="carrito-item-img" alt="${item.nombre}">
                        <span>${item.nombre} (x${item.cantidad})</span>
                    </div>
                    <span>$ ${subtotal.toFixed(2).replace(".", ",")}</span>
                    <button class="btn-eliminar" data-index="${index}">Eliminar</button>
                </li>
            `;
            listaCarrito.innerHTML += itemHTML;
        });

        carritoTotalElement.textContent = `$ ${totalGeneral.toFixed(2).replace(".", ",")}`;
    }

    listaCarrito.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-eliminar")) {
            const index = e.target.getAttribute("data-index");
            let carrito = JSON.parse(localStorage.getItem("carrito"));

            carrito.splice(index, 1);

            localStorage.setItem("carrito", JSON.stringify(carrito));
            renderizarCarrito();
        }
    });

    btnVaciar.addEventListener("click", () => {
        localStorage.removeItem("carrito");
        renderizarCarrito();
    });

    const btnPagar = document.getElementById("finalizar-pago");

    if (btnPagar) {
        btnPagar.addEventListener("click", (e) => {
            e.preventDefault();

            let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

            if (carrito.length === 0) {
                
                console.error("Tu carrito está vacío. Agrega productos antes de pagar.");
                return;
            }

            let totalGeneral = 0;
            let mensaje = "¡Hola GELAZO! Quiero hacer un pedido con los siguientes productos:\n\n";

            carrito.forEach((item) => {
                const precioNumerico = parseFloat(item.precio);
                const subtotal = precioNumerico * item.cantidad;
                totalGeneral += subtotal;
                mensaje += `- ${item.nombre} (x${item.cantidad}) - $ ${subtotal.toFixed(2).replace(".", ",")}\n`;
            });

            mensaje += `\n*Total a pagar: $ ${totalGeneral.toFixed(2).replace(".", ",")}*`;
            mensaje += "\n\nPor favor, confírmenme la disponibilidad y los pasos a seguir para el pago. ¡Gracias!";


            const mensajeCodificado = encodeURIComponent(mensaje);
            const numeroTelefono = "573132356989";
            const whatsappURL = `https://wa.me/${numeroTelefono}?text=${mensajeCodificado}`;

            window.open(whatsappURL, '_blank');

            localStorage.removeItem("carrito");
            renderizarCarrito();
        });
    }

    renderizarCarrito();
});