function validarRetiro(balance, amount) {
    let status = "";

    if (balance < 0) {
        status = "Cuenta bloqueada";
    } else if (amount > balance) {
        status = "Retiro denegado";
    } else {
        status = "Retiro aprobado";
    }

    return status;
}

function verificar() {
    let balance = Number(document.getElementById("balance").value);
    let amount = Number(document.getElementById("amount").value);

    let resultado = validarRetiro(balance, amount);

    document.getElementById("resultado").innerText = resultado;
}
