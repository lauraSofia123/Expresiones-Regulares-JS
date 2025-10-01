// EJERCICIO 1: VALIDACIONES CON EXPRESIONES REGULARES

// Función para mostrar mensajes
function mostrarMensaje(elementoId, texto, esValido) {
    var elemento = document.getElementById(elementoId);
    elemento.textContent = texto;
    elemento.className = esValido ? 'mensaje correcto' : 'mensaje incorrecto';
    elemento.style.display = 'block';
}

function ocultarMensaje(elementoId) {
    document.getElementById(elementoId).style.display = 'none';
}

// Validación de teléfono
var inputTelefono = document.getElementById('telefono');
inputTelefono.addEventListener('input', validarTelefono);

function validarTelefono() {
    var valor = inputTelefono.value;
    
    if (valor === '') {
        ocultarMensaje('msgTelefono');
        return;
    }
    
    var expresion = /^\d{10}$/;
    var esValido = expresion.test(valor);
    
    if (esValido) {
        mostrarMensaje('msgTelefono', '✓ ¡Perfecto! Teléfono válido', true);
    } else {
        mostrarMensaje('msgTelefono', '✗ Ups, debe tener 10 números', false);
    }
}

// Validación de URL
var inputUrl = document.getElementById('url');
inputUrl.addEventListener('input', validarUrl);

function validarUrl() {
    var valor = inputUrl.value;
    
    if (valor === '') {
        ocultarMensaje('msgUrl');
        return;
    }
    
    var expresion = /^https?:\/\/.+/;
    
    if (expresion.test(valor)) {
        mostrarMensaje('msgUrl', '✓ ¡Genial! URL válida', true);
    } else {
        mostrarMensaje('msgUrl', '✗ Debe empezar con http:// o https://', false);
    }
}

// Validación de contraseña
var inputPassword = document.getElementById('contrasena');
inputPassword.addEventListener('input', validarContrasena);

function validarContrasena() {
    var valor = inputPassword.value;
    
    if (valor === '') {
        ocultarMensaje('msgContrasena');
        return;
    }
    
    var longitudMinima = valor.length >= 8;
    var tieneMayuscula = /[A-Z]/.test(valor);
    var tieneDigito = /[0-9]/.test(valor);
    
    var esSegura = longitudMinima && tieneMayuscula && tieneDigito;
    
    if (esSegura) {
        mostrarMensaje('msgContrasena', '✓ ¡Súper segura! 💪', true);
    } else {
        mostrarMensaje('msgContrasena', '✗ Necesita: 8 caracteres, 1 mayúscula y 1 número', false);
    }
}