/* CART */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("cart-count") &&
(document.getElementById("cart-count").innerText = cart.length);

function addToCart(name, price){
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById("cart-count").innerText = cart.length;
    alert("Added to cart!");
}

/* LOAD CART */
function loadCart(){
    let items = document.getElementById("cart-items");
    let total = 0;
    items.innerHTML = "";

    cart.forEach(item=>{
        items.innerHTML += `<p>${item.name} - Rs.${item.price}</p>`;
        total += item.price;
    });

    document.getElementById("total").innerText = "Total: Rs. " + total;
}

/* SIGNUP */
function signup(){
    localStorage.setItem("user", document.getElementById("user").value);
    localStorage.setItem("pass", document.getElementById("pass").value);
    alert("Signup successful!");
    window.location.href="login.html";
}

/* LOGIN */
function login(){
    let u = document.getElementById("loginUser").value;
    let p = document.getElementById("loginPass").value;

    if(u===localStorage.getItem("user") && p===localStorage.getItem("pass")){
        alert("Login successful!");
        window.location.href="index.html";
    }else{
        alert("Invalid login!");
    }
}

/* CHECKOUT */
function loadCheckout(){
    let checkoutItems = document.getElementById("checkout-items");
    let total = 0;
    checkoutItems.innerHTML = "";

    cart.forEach(item=>{
        checkoutItems.innerHTML += `<p>${item.name} - Rs.${item.price}</p>`;
        total += item.price;
    });

    document.getElementById("checkout-total").innerText =
        "Total Payable: Rs. " + total;
}

function placeOrder(){
    alert("Order placed successfully! Thank you for shopping with ZoyaasWear 💎");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}
