// ================================
// PRODUCT DATA
// ================================

const products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 55000,
        rating: 4.8,
        image: "images/laptop.jpg"
    },
    {
        id: 2,
        name: "Smart Phone",
        category: "Electronics",
        price: 25000,
        rating: 4.6,
        image: "images/phone.jpg"
    },
    {
        id: 3,
        name: "Headphones",
        category: "Electronics",
        price: 3000,
        rating: 4.5,
        image: "images/headphones.jpg"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Electronics",
        price: 5000,
        rating: 4.4,
        image: "images/smartwatch.jpg"
    },
    {
        id: 5,
        name: "Shoes",
        category: "Fashion",
        price: 2200,
        rating: 4.3,
        image: "images/shoes.jpg"
    },
    {
        id: 6,
        name: "T-Shirt",
        category: "Fashion",
        price: 900,
        rating: 4.1,
        image: "images/tshirt.jpg"
    }
];

// ================================
// LOCAL STORAGE
// ================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================================
// DISPLAY PRODUCTS
// ================================

function displayProducts() {

    const container = document.getElementById("product-container");

    const search = document
        .getElementById("search")
        .value
        .toLowerCase();

    const category = document
        .getElementById("category")
        .value;

    const sort = document
        .getElementById("sort")
        .value;

    let filtered = [...products];

    // Search
    filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    // Category
    if(category !== "All"){

        filtered = filtered.filter(product =>
            product.category === category
        );

    }

    // Sorting
    if(sort === "priceLow"){

        filtered.sort((a,b)=>a.price-b.price);

    }

    if(sort === "priceHigh"){

        filtered.sort((a,b)=>b.price-a.price);

    }

    if(sort === "rating"){

        filtered.sort((a,b)=>b.rating-a.rating);

    }

    container.innerHTML = "";

    filtered.forEach(product=>{

        container.innerHTML += `
        <div class="card">

            <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy">

            <div class="card-content">

                <h3>${product.name}</h3>

                <p><b>Category:</b> ${product.category}</p>

                <p><b>Price:</b> ₹${product.price}</p>

                <p><b>Rating:</b> ⭐ ${product.rating}</p>

                <button onclick="addToCart(${product.id})">

                    Add to Cart

                </button>

            </div>

        </div>
        `;

    });

}

// ================================
// ADD TO CART
// ================================

function addToCart(id){

    const product = products.find(p=>p.id===id);

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();

}

// ================================
// UPDATE CART
// ================================

function updateCart(){

    const cartItems =
    document.getElementById("cart-items");

    const total =
    document.getElementById("total-price");

    const count =
    document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let totalPrice = 0;

    cart.forEach((item,index)=>{

        totalPrice += item.price;

        cartItems.innerHTML += `

        <div class="cart-item">

            <span>

            ${item.name}

            - ₹${item.price}

            </span>

            <button

            class="remove-btn"

            onclick="removeItem(${index})">

            Remove

            </button>

        </div>

        `;

    });

    total.textContent = totalPrice;

    count.textContent = cart.length;

}

// ================================
// REMOVE PRODUCT
// ================================

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();

}

// ================================
// CLEAR CART
// ================================

document
.getElementById("clear-cart")
.addEventListener("click",()=>{

    cart=[];

    localStorage.removeItem("cart");

    updateCart();

});

// ================================
// SEARCH
// ================================

document
.getElementById("search")
.addEventListener("keyup",displayProducts);

// ================================
// CATEGORY
// ================================

document
.getElementById("category")
.addEventListener("change",displayProducts);

// ================================
// SORT
// ================================

document
.getElementById("sort")
.addEventListener("change",displayProducts);

// ================================
// DARK MODE
// ================================

const themeBtn =
document.getElementById("theme-btn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML="☀️ Light Mode";

    }

    else{

        themeBtn.innerHTML="🌙 Dark Mode";

    }

});

// ================================
// CONTACT FORM
// ================================

document
.getElementById("contact-form")
.addEventListener("submit",function(e){

    e.preventDefault();

    const name =
    document.getElementById("name").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const message =
    document.getElementById("message").value.trim();

    const output =
    document.getElementById("form-message");

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name==="" || email==="" || message===""){

        output.style.color="red";

        output.textContent=
        "Please fill all fields.";

        return;

    }

    if(!emailPattern.test(email)){

        output.style.color="red";

        output.textContent=
        "Please enter a valid email.";

        return;

    }

    output.style.color="green";

    output.textContent=
    "Message sent successfully!";

    this.reset();

});

// ================================
// INITIAL LOAD
// ================================

displayProducts();

updateCart();