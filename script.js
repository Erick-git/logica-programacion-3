function calcularFactorial() {
    const inputNumero = document.getElementById("numero").value;
    const resultado = document.getElementById("resultado");

    const numero = Number(inputNumero);

    if (inputNumero.trim() === "" || isNaN(numero)) {
        resultado.textContent = "Error: debes ingresar un número válido.";
        console.error("Error: el dato ingresado no es un número.");
        return;
    }

    if (numero < 0) {
        resultado.textContent = "Error: el factorial no existe para números negativos.";
        console.error("Error: número negativo.");
        return;
    }

    if (!Number.isInteger(numero)) {
        resultado.textContent = "Error: debes ingresar un número entero.";
        console.error("Error: el número no es entero.");
        return;
    }

    let factorial = 1;

    for (let i = 1; i <= numero; i++) {
        factorial = factorial * i;
    }

    resultado.textContent = `El factorial de ${numero} es: ${factorial}`;
    console.log(`El factorial de ${numero} es: ${factorial}`);
}