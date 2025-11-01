function login() {
  const username = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value;

  // Verifica campos vazios
  if (username === "" || pass === "") {
    alert("Preencha todos os campos!");
    return false;
  }

  // Verifica se tem apenas letras e espaços
  if (!/^[A-Za-zÀ-ÿ\s]+$/.test(username)) {
    alert("O nome deve conter apenas letras!");
    return false;
  }

  // Verifica tamanho mínimo
  if (username.length < 3) {
    alert("O username deve ter pelo menos 3 caracteres!");
    return false;
  }

  // Verifica senha
  if (pass.length < 6) {
    alert("A senha deve ter pelo menos 6 caracteres!");
    return false;
  }

  return true;
}

function togglePassword() {
  const passwordInput = document.getElementById("password");
  const toggleButton = event.target;

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleButton.textContent = "Ocultar senha";
  } else {
    passwordInput.type = "password";
    toggleButton.textContent = "Mostrar senha";
  }
}