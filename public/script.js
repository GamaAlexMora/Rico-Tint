document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("btn-contactanos").addEventListener("click", function() {
    document.getElementById("contactanos").scrollIntoView({
      behavior: "smooth"
    });
  });
});


document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("btn-inicio").addEventListener("click", function () {
        window.location.href = "https://ricotint.com";
    });
});



document.addEventListener("DOMContentLoaded", function () {

  const form = document.querySelector("form");

  form.addEventListener("submit", function (e) {

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input => {
      if (input.type !== "hidden" && input.type !== "submit") {
        if (input.value.trim() === "") {
          valid = false;
        }
      }
    });

    if (!valid) {
      e.preventDefault(); // solo si hay error
      alert("Llena todos los campos");
    }

    // si está bien → NO se bloquea → sí manda correo
  });

});