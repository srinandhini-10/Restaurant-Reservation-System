let cart = JSON.parse(localStorage.getItem("cart")) || [];

console.log(cart);

let table = document.getElementById("cartTable");

let total = 0;

cart.forEach((item,index)=>{

table.innerHTML += `
<tr>
<td>${item.name}</td>
<td>₹${item.price}</td>
<td>
<button onclick="removeItem(${index})">
Remove
</button>
</td>
</tr>
`;

total += item.price;

});

document.getElementById("totalPrice").innerHTML =
"Total: ₹" + total;

function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

location.reload();

}