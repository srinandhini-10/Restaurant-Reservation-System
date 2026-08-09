const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;
    const requests = document.getElementById("requests").value.trim();

    try {

        const response = await fetch("http://localhost:5050/reserve", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                phone,
                email,
                date,
                time,
                guests,
                requests
            })

        });

        const data = await response.json();

        if (response.ok) {
            alert(data.message);
            reservationForm.reset();
        } else {
            alert(data.message);
        }

    } catch (error) {

        console.error(error);
        alert("Unable to connect to the server.");

    }

});