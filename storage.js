const STORAGE_KEY = "finanzas_app_data";

function getData() {
    let data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
}

function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function initData(capitalInicial) {
    const data = {
        capital_inicial: capitalInicial,
        fecha_inicio: new Date().toISOString(),
        transacciones: []
    };
    saveData(data);
}