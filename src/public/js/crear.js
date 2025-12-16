let altaProducts_container = document.getElementById("altaProducts-container")
let url = "http://localhost:3000"

altaProducts_container.addEventListener("submit", async (event) => {
    event.preventDefault(); //Evita el envio por defecto del formulario

    let formData = new FormData(event.target);//bolsa de clave -> valor
    console.log(formData);

    //Transformo la info del objeto FormData en objeto JS normal
    let data = Object.fromEntries(formData.entries());

    try { //Enviando el POST al servidor
        let response = await fetch(`${url}/api/productos`, {
            method: "POST",//metodo de envio
            headers: {
                "Content-Type": "application/json", //le decimos al servidor que le estamos enviando un JSON
            },
            body: JSON.stringify(data)//convierte el objeto JS a formato JSON para enviarlo al servidor
        });

        if (response.ok) {

            console.log(response);
            let result = await response.json();

            console.log(result.message); //devuelve lo q tengamos en el message dentro de nuestro response en el endpoint
            alert(result.message);
        };
    } catch (error) {
        console.error("Error al enviar los datos", error);
        alert("Error al procesar la solicitud")
    }
})