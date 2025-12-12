/* ========================================= */
/*                 HEADER                    */
/* ========================================= */

if (nombre === "" || usuario === "" || password === "") {
    alert("Por favor completa todos los campos.");
    return;
  }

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
