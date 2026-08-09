let order = JSON.parse(localStorage.getItem("latestOrder"));

if(order){

document.getElementById("customerName").innerHTML = order.name;
document.getElementById("customerEmail").innerHTML = order.email;
document.getElementById("customerPhone").innerHTML = order.phone;
document.getElementById("customerAddress").innerHTML = order.address;
document.getElementById("paymentMethod").innerHTML = order.payment;

}