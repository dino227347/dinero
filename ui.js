document.addEventListener("DOMContentLoaded", () => {
    let data = getData();

    if (!data) {
        let capitalInicial = parseFloat(
            prompt("Ingrese su capital inicial:")
        );
        initData(capitalInicial);
        data = getData();
    }

    if (document.getElementById("capitalTotal")) {
        actualizarDashboard();
    }

    if (document.getElementById("historialMovimientos")) {
        renderHistorial();
        renderReinversiones();
    }
});

function actualizarDashboard() {
    const data = getData();
    const totales = calcularTotales(data);

    document.getElementById("capitalInicial").textContent =
        data.capital_inicial.toFixed(2);

    document.getElementById("capitalTotal").textContent =
        totales.capitalTotal.toFixed(2);

    document.getElementById("capitalDisponible").textContent =
        totales.capitalDisponible.toFixed(2);

    document.getElementById("capitalReinvertido").textContent =
        totales.reinvertidoActivo.toFixed(2);

    document.getElementById("crecimientoAbsoluto").textContent =
        totales.crecimiento.toFixed(2);

    document.getElementById("crecimientoPorcentual").textContent =
        totales.crecimientoPct.toFixed(2) + "%";

    document.getElementById("roiGeneral").textContent =
        totales.roiGeneral.toFixed(2) + "%";

    renderGrafica(data);
}

function registrarMovimiento() {
    const data = getData();

    const tipo = document.getElementById("tipo").value;
    const monto = parseFloat(document.getElementById("monto").value);
    const fecha = document.getElementById("fecha").value;
    const descripcion = document.getElementById("descripcion").value;

    if (!monto || monto <= 0 || !fecha) {
        alert("Datos inválidos");
        return;
    }

    const transaccion = {
        id: Date.now(),
        fecha,
        tipo,
        monto,
        descripcion
    };

    if (tipo === "reinversion") {
        transaccion.estado = "activa";
        transaccion.retorno_extra = 0;
    }

    agregarTransaccion(data, transaccion);
    alert("Movimiento guardado");
    location.reload();
}

function renderHistorial() {
    const data = getData();
    const contenedor = document.getElementById("historialMovimientos");
    contenedor.innerHTML = "";

    data.transacciones.forEach(t => {
        contenedor.innerHTML += `
            <p>
                ${t.fecha} | ${t.tipo} | ${t.monto} | ${t.descripcion}
            </p>
        `;
    });
}

function renderReinversiones() {
    const data = getData();
    const contenedor = document.getElementById("listaReinversiones");
    contenedor.innerHTML = "";

    data.transacciones
        .filter(t => t.tipo === "reinversion" && t.estado === "activa")
        .forEach(t => {
            contenedor.innerHTML += `
                <p>
                    ${t.fecha} | ${t.monto}
                    <button onclick="recuperar(${t.id})">
                        Marcar Recuperada
                    </button>
                </p>
            `;
        });
}

function recuperar(id) {
    const data = getData();
    const retorno = parseFloat(prompt("Ingrese retorno generado:"));

    const reinv = data.transacciones.find(t => t.id === id);
    reinv.estado = "recuperada";
    reinv.fecha_recuperacion = new Date().toISOString();
    reinv.retorno_extra = retorno;

    saveData(data);
    alert("Reinversión recuperada");
    location.reload();
}