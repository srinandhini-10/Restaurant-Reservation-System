const menuContainer = document.getElementById("menuContainer");

async function loadMenu() {

    try {

        const response = await fetch("http://localhost:5050/api/menu");

        const menuItems = await response.json();

        menuContainer.innerHTML = "";

        menuItems.forEach(item => {

            menuContainer.innerHTML += `

                <div class="menu-card">

                    <img src="${item.image}" alt="${item.food_name}">

                    <div class="menu-info">

                        <h3>${item.food_name}</h3>

                        <p>${item.description}</p>

                        <h4>₹${item.price}</h4>

                        <button onclick="addToCart('${item.food_name}', ${item.price})">
                            Add to Cart
                        </button>

                    </div>

                </div>

            `;

        });

    } catch (error) {

        console.error("Error loading menu:", error);

        menuContainer.innerHTML =
            "<p>Unable to load menu items.</p>";

    }

}

function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name,
        price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");

}

loadMenu();