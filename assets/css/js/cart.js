let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

function displayCart(){

cartItems.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

total += item.price * item.qty;

cartItems.innerHTML += `

<div class="cart-item">

<img src="${item.img}">

<div class="cart-info">

<h3>${item.name}</h3>

<p>$${item.price} x ${item.qty}</p>

</div>

<button class="removeBtn" onclick="removeItem(${index})">Remove</button>

</div>

`;

});

totalPrice.innerText = total.toFixed(2);

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart", JSON.stringify(cart));

displayCart();

}

displayCart();