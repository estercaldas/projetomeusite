function registrar() {
  const nome = document.getElementById("nome").value;
  const senha = document.getElementById("senha").value;
  const confirmar = document.getElementById("confirmarSenha").value;

  if (nome === "" || senha === "" || confirmar === "") {
    alert("Preencha todos os campos!");
    return false;
  }

  if (!/^[A-Za-zÀ-ÿ\s]+$/.test(nome)) {
    alert("O nome deve conter apenas letras!");
    return false;
  }

  if (nome.length <= 5) {
    alert("O nome deve ter pelo menos 5 caracteres!");
    return false;
  }

  if (senha.length < 6) {
    alert("A senha deve ter pelo menos 6 caracteres!");
    return false;
  }

  if (senha !== confirmar) {
    alert("As senhas não coincidem!");
    return false;
  }

  return true;
}
