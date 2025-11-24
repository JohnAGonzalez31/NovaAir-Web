// ========= "BASE DE DATOS" SIMULADA =========
const vuelosBD = window.vuelosNova || [];

// ========= estados =========
let vuelosFiltrados = [...vuelosBD];
let paginaActual = 1;
let filasPorPagina = 5;

// ========= Referencias DOM =========
const inputNumero   = document.getElementById("numero-vuelo");
const inputOrigen   = document.getElementById("origen");
const inputDestino  = document.getElementById("destino");
const inputFechas   = document.getElementById("rango-fechas");
const selectClase   = document.getElementById("clase");
const inputPersonas = document.getElementById("personas");
const btnBuscar     = document.getElementById("btn-buscar");

const selectFilas   = document.getElementById("filas-por-pagina");
const tbody         = document.getElementById("tbody-vuelos");
const spanTotal     = document.getElementById("total-vuelos");
const btnAnterior   = document.getElementById("btn-anterior");
const btnSiguiente  = document.getElementById("btn-siguiente");
const spanInfoPag   = document.getElementById("info-pagina");

// ========= Inicialización =========
document.addEventListener("DOMContentLoaded", () => {
    filasPorPagina = parseInt(selectFilas.value, 10);
    vuelosFiltrados = [...vuelosBD];
    renderTabla();
});

// ========= eventos =========

btnBuscar.addEventListener("click", () => {
    const numeroVuelo = inputNumero.value.trim();
    const origen      = inputOrigen.value.trim();
    const destino     = inputDestino.value.trim();
    const rango       = inputFechas.value.trim();
    const clase       = selectClase.value;
    const personasStr = inputPersonas.value.trim();

    const partes   = rango.split("-");
    const fechaIda = (partes[0] || "").trim();

    const sinFiltros =
        !numeroVuelo &&
        !origen &&
        !destino &&
        !rango &&
        (clase === "todas" || !clase);

    // 1) Solo número de vuelo -> buscar por código
    if (numeroVuelo && !origen && !destino && !rango) {
        const codigoBuscado = numeroVuelo.toLowerCase();

        vuelosFiltrados = vuelosBD.filter(v =>
            v.codigo.toLowerCase().includes(codigoBuscado)
        );

        paginaActual = 1;
        renderTabla();
        return;
    }

    // 2) Sin nada (botón buscar vacío) -> mostrar todos
    if (sinFiltros) {
        vuelosFiltrados = [...vuelosBD];
        paginaActual = 1;
        renderTabla();
        return;
    }

    // 3) Si introduces DESTINO, obligar a llenar todo lo demás
    if (destino) {
        const faltanDatos =
            !origen ||
            !fechaIda ||
            !personasStr ||
            !clase;

        if (faltanDatos) {
            alert(
                "Para buscar por destino debes completar:\n" +
                "- Origen\n" +
                "- Rango de fechas (al menos salida)\n" +
                "- Clase\n" +
                "- No. de pasajeros"
            );
            return;
        }

        // Buscar con filtros completos
        aplicarFiltrosAvanzados(origen, destino, fechaIda, clase);
        paginaActual = 1;
        renderTabla();
        return;
    }

    // 4) Si no se cumple ninguno de los casos anteriores,
    //    la combinación es inválida
    alert(
        "Opciones válidas de búsqueda:\n" +
        "1) Solo número de vuelo\n" +
        "2) Dejar todo vacío para ver todos\n" +
        "3) Completar Destino + Origen + Fecha + Clase + Pasajeros"
    );
});

// cuando cambia filas por página
selectFilas.addEventListener("change", () => {
    filasPorPagina = parseInt(selectFilas.value, 10);
    paginaActual = 1;
    renderTabla();
});

// paginación
btnAnterior.addEventListener("click", () => {
    if (paginaActual > 1) {
        paginaActual--;
        renderTabla();
    }
});

btnSiguiente.addEventListener("click", () => {
    const totalPaginas = Math.ceil(vuelosFiltrados.length / filasPorPagina) || 1;
    if (paginaActual < totalPaginas) {
        paginaActual++;
        renderTabla();
    }
});

// ========= funciones =========

function aplicarFiltrosAvanzados(origen, destino, fechaIda, clase) {
    const origenLower  = origen.toLowerCase();
    const destinoLower = destino.toLowerCase();

    vuelosFiltrados = vuelosBD.filter(v => {
        const coincideOrigen  = v.origen.toLowerCase().includes(origenLower);
        const coincideDestino = v.destino.toLowerCase().includes(destinoLower);
        const coincideClase   = (clase === "todas") || (v.clase === clase);
        const coincideFecha   = v.fecha === fechaIda;

        return coincideOrigen && coincideDestino && coincideClase && coincideFecha;
    });
}

function renderTabla() {
    tbody.innerHTML = "";

    const totalRegistros = vuelosFiltrados.length;
    spanTotal.textContent = totalRegistros;

    const totalPaginas = Math.max(1, Math.ceil(totalRegistros / filasPorPagina));
    if (paginaActual > totalPaginas) paginaActual = totalPaginas;

    // Si no hay vuelos
    if (totalRegistros === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 7;
        td.textContent = "No se encontraron vuelos con los criterios de búsqueda.";
        td.style.textAlign = "center";
        td.style.padding = "16px";
        tr.appendChild(td);
        tbody.appendChild(tr);

        spanInfoPag.textContent = "Sin resultados";
        btnAnterior.disabled  = true;
        btnSiguiente.disabled = true;

        alert("No hay vuelos disponibles para esa búsqueda.");
        return;
    }

    const inicio = (paginaActual - 1) * filasPorPagina;
    const fin = inicio + filasPorPagina;
    const paginaVuelos = vuelosFiltrados.slice(inicio, fin);

    const personas = parseInt(inputPersonas.value, 10) || 1;

    paginaVuelos.forEach(vuelo => {
        const tr = document.createElement("tr");

        // Código de vuelo
        const tdCodigo = document.createElement("td");
        tdCodigo.textContent = vuelo.codigo;

        // Precio total según pasajeros
        const tdPrecio = document.createElement("td");
        const totalVuelo = vuelo.precio * personas;
        tdPrecio.textContent = `$${totalVuelo}`;

        // Origen
        const tdOrigen = document.createElement("td");
        tdOrigen.textContent = vuelo.origen;

        // Destino
        const tdDestino = document.createElement("td");
        tdDestino.textContent = vuelo.destino;

        // Fecha
        const tdFecha = document.createElement("td");
        tdFecha.textContent = vuelo.fecha;

        // Clase
        const tdClase = document.createElement("td");
        tdClase.textContent = vuelo.clase;

        // Pasajeros
        const tdPasajeros = document.createElement("td");
        tdPasajeros.textContent = personas;

        tr.appendChild(tdCodigo);
        tr.appendChild(tdPrecio);
        tr.appendChild(tdOrigen);
        tr.appendChild(tdDestino);
        tr.appendChild(tdFecha);
        tr.appendChild(tdClase);
        tr.appendChild(tdPasajeros);

        tbody.appendChild(tr);
    });

    const totalPaginasFinal = Math.max(1, Math.ceil(totalRegistros / filasPorPagina));
    spanInfoPag.textContent = `Página ${paginaActual} de ${totalPaginasFinal}`;

    btnAnterior.disabled  = paginaActual <= 1;
    btnSiguiente.disabled = paginaActual >= totalPaginasFinal;
}


