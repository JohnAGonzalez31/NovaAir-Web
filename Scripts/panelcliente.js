document.addEventListener("DOMContentLoaded", function () {

    // 1) Verificar cliente logueado
    var data = localStorage.getItem("clienteActual");

    if (!data) {
        // Si NO hay cliente logueado, sacarlo del panel
        window.location.href = "InicioSesion.html";
        return;
    }

    var cliente = JSON.parse(data);

    // 2) Rellenar texto en el panel (derecha)
    var nombreEl = document.getElementById("nombreCliente");
    var emailEl  = document.getElementById("emailCliente");
    var telEl    = document.getElementById("telefonoCliente");

    if (nombreEl) nombreEl.textContent = cliente.nombre;
    if (emailEl)  emailEl.textContent  = cliente.correo;
    if (telEl)    telEl.textContent    = cliente.telefono || "000-000";

    // 3) Rellenar también el sidebar (izquierda)
    var sidebarNombreEl = document.getElementById("sidebarNombreCliente");
    var sidebarEmailEl  = document.getElementById("sidebarEmailCliente");

    if (sidebarNombreEl) sidebarNombreEl.textContent = cliente.nombre;
    if (sidebarEmailEl)  sidebarEmailEl.textContent  = cliente.correo;

    // 4) Mostrar "Próximo vuelo" si hay una reserva guardada
    var reservaData = localStorage.getItem("reservaActual");
    if (reservaData) {
        var reserva = JSON.parse(reservaData);

        var proximoVueloCard = document.getElementById("cardProximoVuelo");
        if (proximoVueloCard) {
            proximoVueloCard.innerHTML = ''
                + '<h2 style="font-size:1.1rem; margin-bottom:10px;">Próximo vuelo</h2>'
                + '<p style="font-size:0.9rem; color:#444;">'
                +     '<strong>' + reserva.origen + '</strong> → <strong>' + reserva.destino + '</strong><br>'
                +     'Fecha de salida: <strong>' + reserva.fechaIda + '</strong><br>'
                +     (reserva.fechaVuelta ? 'Fecha de regreso: <strong>' + reserva.fechaVuelta + '</strong><br>' : '')
                +     'Clase: <strong>' + reserva.clase + '</strong><br>'
                +     'Pasajeros: <strong>' + reserva.pasajeros + '</strong><br>'
                +     'Hora: <strong>' + reserva.horaSalida + '</strong> • Desde <strong>US$ ' + reserva.precio + '</strong>'
                + '</p>';
        }
    }

    // 5) Cerrar sesión: botón del sidebar
    var btnCerrarSesionLateral = document.getElementById("btnCerrarSesionLateral");
    if (btnCerrarSesionLateral) {
        btnCerrarSesionLateral.addEventListener("click", function () {
            localStorage.removeItem("clienteActual");
            window.location.href = "InicioSesion.html";
        });
    }

    // 6) Cerrar sesión: botón de Acciones (móvil)
    var btnCerrarSesionAcciones = document.getElementById("btnCerrarSesionAcciones");
    if (btnCerrarSesionAcciones) {
        btnCerrarSesionAcciones.addEventListener("click", function () {
            localStorage.removeItem("clienteActual");
            window.location.href = "InicioSesion.html";
        });
    }
});
