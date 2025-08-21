function mostrarCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const contenedor = document.getElementById("carritoContenido");

    if (!contenedor) return;

    contenedor.innerHTML = "";
    let subtotal = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p><center>El carrito está vacío.</center></p>";
    } else {
        carrito.forEach((item, index) => {
            const precio = parseFloat(item.total.replace(/[^\d.-]/g, ""));
            subtotal += precio;

            // CAMBIO 1: Creamos una variable para mostrar detalles que solo aplican a ciertos productos.
            let detalleExtraHTML = '';
            if (item.totalSeguidores) {
                detalleExtraHTML = `
                    <p style="flex: 1 1 48%; margin: 2px 0;">
                        <strong>Total Anual:</strong> ${item.totalSeguidores} Seguidores
                    </p>
                `;
            }

            contenedor.innerHTML += `
                <div style="position: relative; margin-bottom: 10px; border: 1px solid #ddd; border-radius: 10px; padding: 10px 12px 34px; background-color: #fafafa; font-size: 0.85em; box-shadow: 0 1px 3px rgba(0,0,0,0.08);">
                    <span onclick="eliminarDelCarrito(${index})"
                        style="position: absolute; top: 6px; right: 10px; font-size: 18px; font-weight: bold; color: #888; cursor: pointer;"
                        onmouseover="this.style.color='#ff4136'" 
                        onmouseout="this.style.color='#888'">
                        &times;
                    </span>
                    <h3 style="margin: 0 0 8px; color: #444; font-size: 1em; border-bottom: 1px solid #e0e0e0; padding-bottom: 4px;">
                        ${item.tipo} para Instagram </h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        <p style="flex: 1 1 48%; margin: 2px 0; word-break: break-word;">
                            <strong>Objetivo:</strong> ${item.usuario}
                        </p>
                        <p style="flex: 1 1 48%; margin: 2px 0;"><strong>Cantidad:</strong> ${item.cantidad}</p>
                        <p style="flex: 1 1 48%; margin: 2px 0;"><strong>Plan:</strong> ${item.plan}</p>
                        ${detalleExtraHTML} <p style="flex: 1 1 100%; margin: 2px 0;">
                            <strong>Enlace:</strong> <a href="${item.link}" target="_blank" style="color: #007bff; text-decoration: underline;">Ver enlace</a>
                        </p>
                    </div>
                    <div style="text-align: right; margin-top: 10px;">
                        <strong style="color: #ff4136; font-size: 1em;">Subtotal: ${item.total}</strong>
                    </div>
                </div>
            `;
        });
    }

    const iva = subtotal * 0.16;
    const totalFinal = subtotal + iva;

    if (document.getElementById("subtotal")) {
        document.getElementById("subtotal").textContent = `MXN$${subtotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
    }
    if (document.getElementById("iva")) {
        document.getElementById("iva").textContent = `MXN$${iva.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
    }
    if (document.getElementById("totalFinal")) {
        document.getElementById("totalFinal").textContent = `MXN$${totalFinal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
    }

    if (document.getElementById("modalCarrito")) document.getElementById("modalCarrito").style.display = "block";
    if (document.getElementById("overlayCarrito")) document.getElementById("overlayCarrito").style.display = "block";
    document.body.style.overflow = "hidden";
}

function cerrarCarrito() {
  if (document.getElementById("modalCarrito")) document.getElementById("modalCarrito").style.display = "none";
  if (document.getElementById("overlayCarrito")) document.getElementById("overlayCarrito").style.display = "none";
  document.body.style.overflow = "auto";
}

function eliminarDelCarrito(index) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.splice(index, 1);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
  actualizarNotificacionCarrito();
  if (typeof mostrarToast === 'function') {
    mostrarToast("Producto eliminado del carrito", "info");
  }
}

function actualizarNotificacionCarrito() {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  const noti = document.getElementById("notificacionCarrito");
  if (noti) {
    noti.textContent = carrito.length > 0 ? carrito.length : "";
  }
}



// Validar existencia antes de agregar eventos
const btnFinalizar = document.getElementById("btnFinalizar");
if (btnFinalizar) {
  btnFinalizar.addEventListener("click", function () {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    if (carrito.length === 0) {
      if (typeof mostrarToast === 'function') {
        mostrarToast("Tu carrito está vacío.", "error");
      }
      return;
    }

    localStorage.removeItem("compraDirecta");
    sessionStorage.removeItem("compraDirectaActiva");
    sessionStorage.setItem("compraPermitida", "true");
    
    sessionStorage.setItem("iniciando_checkout", "true"); // La llave de entrada

    window.location.href = "compra_final.html";
  });
}


document.addEventListener("DOMContentLoaded", () => {
  actualizarNotificacionCarrito();
});
