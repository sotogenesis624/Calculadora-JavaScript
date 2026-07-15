const pantalla = document.getElementById('pantalla');

function agregarNumero(numero) {
    if (pantalla.value === '0' || pantalla.value === 'Error' || pantalla.value === 'Error (Raíz Negativa)') {
        pantalla.value = numero;
    } else {
        pantalla.value += numero;
    }
}

function agregarOperador(operador) {
    const ultimoCaracter = pantalla.value.slice(-1);
    
    if (pantalla.value === '' && operador !== '-') return;

    if (['+', '-', '*', '/', '**'].includes(ultimoCaracter)) {
       
        pantalla.value = pantalla.value.slice(0, -1) + operador;
    } else {
        pantalla.value += operador;
    }
}


function limpiarPantalla() {
    pantalla.value = '';
}

function borrarUltimo() {
    pantalla.value = pantalla.value.slice(0, -1);
}

function calcularRaizCuadrada() {
    if (pantalla.value === '') return;
    
    const valor = parseFloat(pantalla.value);
    if (valor < 0) {
        pantalla.value = "Error (Raíz Negativa)";
    } else {
        pantalla.value = Math.sqrt(valor).toString();
    }
}

function calcularResultado() {
    if (pantalla.value === '') return;

    try {
        const resultado = new Function(`return ${pantalla.value}`)();
        
        if (resultado === Infinity || isNaN(resultado)) {
            pantalla.value = "Error";
        } else {
            pantalla.value = Number(resultado.toFixed(8)).toString();
        }
    } catch (error) {
        pantalla.value = "Error";
    }
}