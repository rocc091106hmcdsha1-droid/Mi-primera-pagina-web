 function validar() {
      const usuario = document.getElementById("usuario").value.trim();
      const contrasena = document.getElementById("contrasena").value.trim();
      const mensaje = document.getElementById("mensaje");

      // Verifica usuario y contraseña correctos
      if (usuario === "christopher" && contrasena === "1234") {
        // Guardar sesión en localStorage
        localStorage.setItem("logueado", "true");

        // Redirigir a la página principal
        window.location.href = "index.html";
      } else {
        // Mostrar mensaje de error
        mensaje.textContent = "Usuario o contraseña incorrectos";
        mensaje.style.color = "red";
      }
    }