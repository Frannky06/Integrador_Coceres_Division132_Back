document.addEventListener("DOMContentLoaded", () => {

    // Confirmación visual de que cargó
    console.log("Registros admin cargados correctamente");

    // Botón exportar encuestas a Excel
    const btnExport = document.querySelector(".btn-export");

    if (btnExport) {
        btnExport.addEventListener("click", () => {
            window.location.href = "/api/encuestas/excel";
        });
    }

});
