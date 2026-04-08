 function validarLogin() {
      const email = document.getElementById("email").value.trim();
      const senha = document.getElementById("senha").value.trim();

      // Verifica se o email contém "@"
      if (!email.includes("@")) {
        alert("Por favor, insira um email válido contendo '@'.");
        return;
      }

      // Verifica se a senha tem pelo menos 6 caracteres
      if (senha.length < 6) {
        alert("A senha deve ter no mínimo 6 caracteres.");
        return;
      }

      // Se passou nas validações
      alert("Login válido! Dados prontos para envio.");
      // Aqui você poderia enviar os dados ao servidor
    }
 