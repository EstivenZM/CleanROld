document.getElementById("loginForm").addEventListener("submit", async function (e) {
    // Evitamos que el botón recargue la pagina. / We prevent the button from reloading the page.
    e.preventDefault();

    // Obtenemos los datos que digite el usuario. / We obtain the data entered by the user.
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Si los campos están vacíos, se le notifica al usuario. / If the fields are empty, the user is notified.
    if (!email || !password) {
        Swal.fire({
            icon: "warning",
            title: "Incomplete fields.",
            text: "All fields are required."
        });

        return;
    }

    try {
        // Realizamos la petición al servidor para validar las credenciales. / We make the request to the server to validate the credentials.
        /* const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, role })
        }); */

        // Convertimos la respuesta en formato JSON. / We convert the response into JSON format.
        /* const data = await response.json(); */

        // Si los datos no esxisten o son incorrectos, se notifica al usuario. / If the data does not exist or is incorrect, the user is notified.
        /* if (!response.ok || !data.success) {
            Swal.fire({
                icon: "error",
                title: "Incorrect credentials.",
                text: data.message || "Invalid email or password."
            });

            return;
        } */

        // Guardamos la sesión en sessionStorage. / We save the session in sessionStorage.
        sessionStorage.setItem("user", JSON.stringify({
            email: data.user.email,
            name: data.user.name
        }));

        // Notificamos éxito el inicio de sesión. / We successfully notified you of your login.
        Swal.fire({
            icon: "success",
            title: "Welcome!",
            text: `Hello ${data.user.name}, access granted.`,
            timer: 2000,
            showConfirmButton: false
        }).then(() => {
            // Si las credenciales son correctas, se redirecciona a ... / If the credentials are correct, you will be redirected to ...
            window.location.href = "...";
        });

    } catch (err) {
        // Si ocurre un error en la conexión con el servidor, se notifica al usuario. / If a server connection error occurs, the user is notified.
        console.error(err);
        Swal.fire({
            icon: "error",
            title: "Connection error.",
            text: "An error has occurred with the connection to the server."
        });
    }
});
