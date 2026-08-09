alert("checkout.js loaded");
document.getElementById("checkoutForm").addEventListener("submit", function(e){

    e.preventDefault();

    let order = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        payment: document.getElementById("payment").value,
        cart: JSON.parse(localStorage.getItem("cart")) || []
    };

    localStorage.setItem("latestOrder", JSON.stringify(order));

    localStorage.removeItem("cart");

    alert("Order Placed Successfully!");

    window.location.href = "order-success.html";

});