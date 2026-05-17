
function generarPassword() {
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
    let pass = "";

    for (let i = 0; i < 12; i++) {
        pass += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }

    document.getElementById("passwordGenerada").textContent = pass;
}


function generarCodigo() {
    const codigo = Math.floor(100000 + Math.random() * 900000);
    document.getElementById("codigo").textContent = codigo;
}

