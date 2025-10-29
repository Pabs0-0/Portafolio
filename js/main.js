
document.addEventListener("DOMContentLoaded", () => {
  const btnDownload = document.getElementById("btnDownload");
  if (btnDownload) {
    btnDownload.addEventListener("click", () => {
      const link = document.createElement("a");
      link.href = "assets/Hoja_de_vida_pabs.pdf";
      link.download = "Hoja_de_vida_Paula_Barbosa.pdf";
      link.click();
    });
  }
});




