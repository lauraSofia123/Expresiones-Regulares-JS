// EJERCICIO 2: CALCULADORA DE DÍAS

var campoFechaInicio = document.getElementById('fechaInicial');
var campoFechaFin = document.getElementById('fechaFinal');
var displayContador = document.getElementById('contador');

campoFechaInicio.addEventListener('change', actualizarContador);
campoFechaFin.addEventListener('change', actualizarContador);

function actualizarContador() {
    var valorInicio = campoFechaInicio.value;
    var valorFin = campoFechaFin.value;
    
    if (!valorInicio || !valorFin) {
        displayContador.textContent = '-';
        return;
    }
    
    var resultado = calcularDiasEntreFechas(valorInicio, valorFin);
    displayContador.textContent = resultado;
}

function calcularDiasEntreFechas(fechaInicio, fechaFin) {
    var inicio = new Date(fechaInicio);
    var fin = new Date(fechaFin);
    
    var milisegundosEnUnDia = 1000 * 60 * 60 * 24;
    var diferenciaEnMilisegundos = fin.getTime() - inicio.getTime();
    var dias = Math.round(diferenciaEnMilisegundos / milisegundosEnUnDia);
    
    return dias;
}