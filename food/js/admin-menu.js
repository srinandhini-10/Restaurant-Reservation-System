let menu = JSON.parse(localStorage.getItem("menu")) || [];



function addFood(){

    let name = document.getElementById("foodName").value;

    let price = document.getElementById("foodPrice").value;


    let item = {

        name:name,
        price:price

    };


    menu.push(item);


    localStorage.setItem("menu", JSON.stringify(menu));


    displayMenu();


}



function displayMenu(){


let table = document.getElementById("menuList");


table.innerHTML="";


menu.forEach((item,index)=>{


table.innerHTML += `

<tr>

<td style="padding:15px;">
${item.name}
</td>


<td>
₹${item.price}
</td>


<td>

<button onclick="deleteFood(${index})">

Delete

</button>

</td>


</tr>

`;

});


}



function deleteFood(index){


menu.splice(index,1);


localStorage.setItem("menu",JSON.stringify(menu));


displayMenu();


}



displayMenu();