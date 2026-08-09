document.getElementById("reservationForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let guests = document.getElementById("guests").value;
    let requests = document.getElementById("requests").value;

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

        alert(data.message);

        if (response.ok) {

            localStorage.setItem("reservation", JSON.stringify({
                name,
                date,
                time,
                guests
            }));

            window.location.href = "confirmation.html";
        }

    } catch (error) {

        console.log(error);
        alert("Could not connect to the server.");

    }

});