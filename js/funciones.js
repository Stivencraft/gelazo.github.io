let totalCarrito = 0;
const contadorCarrito = document.getElementById("carrito-contador");

function actualizarContador() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    totalCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    if (contadorCarrito) {
        contadorCarrito.textContent = totalCarrito;
    }
}

document.querySelectorAll(".producto").forEach((producto, index) => {
    let cantidadTexto = producto.querySelector("span");
    let cantidad = 1;

    producto.querySelector(".menos").addEventListener("click", () => {
        if (cantidad > 1) {
            cantidad--;
            cantidadTexto.textContent = cantidad;
        }
    });

    producto.querySelector(".mas").addEventListener("click", () => {
        cantidad++;
        cantidadTexto.textContent = cantidad;
    });

    producto.querySelector(".btn-agregar").addEventListener("click", () => {
        let nombre = producto.querySelector("h3").innerText;
        let precioTexto = producto.querySelector("p").innerText.replace("$", "").replace(",", ".");
        let precio = parseFloat(precioTexto);
        
        let imgElement = producto.querySelector("img");
        let imgSrc = imgElement ? imgElement.src : 'imagenes/placeholder.png'; 
        
        let nuevoProducto = { nombre, precio, cantidad, imgSrc };

        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        let existente = carrito.find(item => item.nombre === nombre);
        if (existente) {
            existente.cantidad += cantidad;
        } else {
            carrito.push(nuevoProducto);
        }

        localStorage.setItem("carrito", JSON.stringify(carrito));

        totalCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        contadorCarrito.textContent = totalCarrito;

        mostrarMensaje(`${nombre} agregado ✅`);
    });
});

function mostrarMensaje(texto) {
    let aviso = document.createElement("div");
    aviso.classList.add("mensaje-carrito");
    aviso.innerText = texto;

    document.body.appendChild(aviso);

    setTimeout(() => {
        aviso.remove();
    }, 2000);
}

function manejarBusqueda(textoBusqueda) {
    const productosGrid = document.querySelector(".productos-grid");
    const textoNormalizado = textoBusqueda.toLowerCase().trim();

    if (productosGrid) {
        const productos = productosGrid.querySelectorAll(".producto");
        productos.forEach(producto => {
            const nombreProducto = producto.querySelector("h3").textContent.toLowerCase();
            
            if (nombreProducto.includes(textoNormalizado)) {
                producto.style.display = "block";
            } else {
                producto.style.display = "none";
            }
        });
    } 
    
    else if (document.body.classList.contains('pagina-inicio') && textoNormalizado.length > 0) {
        const terminoCodificado = encodeURIComponent(textoNormalizado);
        window.location.href = `categoria1.html?buscar=${terminoCodificado}`;
    }
}


document.addEventListener("DOMContentLoaded", () => {
    actualizarContador(); 

    const inputBuscador = document.querySelector(".buscador input[type='text']");
    const botonBuscador = document.querySelector(".buscador button");

    if (inputBuscador) {
        inputBuscador.addEventListener("keyup", (e) => {
            if (e.key === "Enter") {
                manejarBusqueda(inputBuscador.value);
            }
        });

        botonBuscador.addEventListener("click", () => {
            manejarBusqueda(inputBuscador.value);
        });

        const urlParams = new URLSearchParams(window.location.search);
        const terminoBusquedaURL = urlParams.get('buscar');
        
        if (terminoBusquedaURL) {
            inputBuscador.value = terminoBusquedaURL;
            manejarBusqueda(terminoBusquedaURL);
        }
    }
});