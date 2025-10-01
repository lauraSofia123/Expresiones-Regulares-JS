// EJERCICIO 3: TABLERO KANBAN CON DRAG AND DROP

var elementoArrastrado = null;

function inicializarKanban() {
    var todasLasTareas = document.querySelectorAll('.item');
    var todasLasColumnas = document.querySelectorAll('.list');
    
    configurarTareas(todasLasTareas);
    configurarColumnas(todasLasColumnas);
}

function configurarTareas(tareas) {
    for (var i = 0; i < tareas.length; i++) {
        tareas[i].addEventListener('dragstart', alIniciarArrastre);
        tareas[i].addEventListener('dragend', alTerminarArrastre);
    }
}

function configurarColumnas(columnas) {
    for (var i = 0; i < columnas.length; i++) {
        columnas[i].addEventListener('dragover', alPasarSobre);
        columnas[i].addEventListener('drop', alSoltar);
    }
}

function alIniciarArrastre(evento) {
    elementoArrastrado = this;
    this.style.opacity = '0.5';
}

function alTerminarArrastre() {
    this.style.opacity = '1';
    elementoArrastrado = null;
}

function alPasarSobre(evento) {
    evento.preventDefault();
}

function alSoltar(evento) {
    evento.preventDefault();
    
    if (elementoArrastrado !== null) {
        moverTareaAColumna(elementoArrastrado, this);
    }
}

function moverTareaAColumna(tarea, columnaDestino) {
    columnaDestino.appendChild(tarea);
}

// Inicializar el tablero
inicializarKanban();