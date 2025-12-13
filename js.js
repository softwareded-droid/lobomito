/* ========================================= */
/*                 HEADER                    */
/* ========================================= */
// Abrir modal
document.getElementById("btnLogin").addEventListener("click", () => {
  document.getElementById("modalLogin").style.display = "flex";
});

// Cerrar modal
document.getElementById("btnCerrar").addEventListener("click", () => {
  document.getElementById("modalLogin").style.display = "none";
});
/* ========================================= */
/*                CONTENIDO                  */
/* ========================================= */
document.getElementById("btnEnviar").addEventListener("click", () => {
  let nombre = document.getElementById("nombre").value.trim();
  let usuario = document.getElementById("usuario").value.trim();
  let password = document.getElementById("password").value.trim();

  if (nombre === "" || usuario === "" || password === "") {
    alert("Por favor completa todos los campos.");
    return;
  }
  /* ========================================= */
/*                  FOOTER                   */
/* ========================================= */

  alert(`Bienvenido ${nombre} (Usuario: ${usuario})`);
  document.getElementById("modalLogin").style.display = "none";
});
