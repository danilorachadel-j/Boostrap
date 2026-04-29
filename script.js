document.getElementById('loginform').addEventListener('submit', function (event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (email !== "" && senha !== "") {
        alert("Login realizado com sucesso!\nUsuário: " + email);
        console.log("Tentativa de login com: ", email);
    } else {
        alert("Por favor, preencha todos os campos");
    }
});

