function calcularTotales(data) {
    let ingresos = 0;
    let egresos = 0;
    let reinvertidoActivo = 0;
    let retornos = 0;
    let totalReinvertidoRecuperado = 0;

    data.transacciones.forEach(t => {
        if (t.tipo === "ingreso") ingresos += t.monto;
        if (t.tipo === "egreso") egresos += t.monto;

        if (t.tipo === "reinversion") {
            if (t.estado === "activa") {
                reinvertidoActivo += t.monto;
            }
            if (t.estado === "recuperada") {
                retornos += t.retorno_extra;
                totalReinvertidoRecuperado += t.monto;
            }
        }
    });

    let capitalTotal =
        data.capital_inicial + ingresos - egresos + retornos;

    let capitalDisponible =
        capitalTotal - reinvertidoActivo;

    let crecimiento =
        capitalTotal - data.capital_inicial;

    let crecimientoPct =
        (crecimiento / data.capital_inicial) * 100;

    let roiGeneral =
        totalReinvertidoRecuperado > 0
            ? (retornos / totalReinvertidoRecuperado) * 100
            : 0;

    return {
        ingresos,
        egresos,
        reinvertidoActivo,
        retornos,
        capitalTotal,
        capitalDisponible,
        crecimiento,
        crecimientoPct,
        roiGeneral
    };
}

function agregarTransaccion(data, transaccion) {
    data.transacciones.push(transaccion);
    saveData(data);
}

function obtenerCapitalAcumulado(data) {
    let capital = data.capital_inicial;
    let acumulado = [];

    let ordenadas = [...data.transacciones]
        .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

    ordenadas.forEach(t => {
        if (t.tipo === "ingreso") capital += t.monto;
        if (t.tipo === "egreso") capital -= t.monto;

        if (t.tipo === "reinversion" && t.estado === "recuperada") {
            capital += t.retorno_extra;
        }

        acumulado.push({
            fecha: t.fecha,
            capital: capital
        });
    });

    return acumulado;
}