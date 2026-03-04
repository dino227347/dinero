let chart;

function renderGrafica(data) {
    const ctx = document.getElementById("graficaCapital");

    const acumulado = obtenerCapitalAcumulado(data);

    const labels = acumulado.map(p => p.fecha);
    const valores = acumulado.map(p => p.capital);

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Capital Total",
                data: valores
            }]
        }
    });
}