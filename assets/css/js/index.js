

/* LOGIN PAGE REDIRECT */

document.getElementById("loginBtn").addEventListener("click", function(){
window.location.href = "login.html";
});

/* SEARCH FUNCTION */

const searchIcon = document.getElementById("searchIcon");
const searchBox = document.getElementById("searchBox");
const productCards = document.getElementById("productContainer");


// show search box when clicking icon
searchIcon.addEventListener("click", () => {

if(searchBox.style.display === "none"){
searchBox.style.display = "block";
searchBox.focus();
}else{
searchBox.style.display = "none";
}

});


// filter products while typing
searchBox.addEventListener("keyup", function(){

let searchValue = searchBox.value.toLowerCase();

let cards = document.querySelectorAll(".product-card");

cards.forEach(card => {

let productName = card.querySelector("h3").innerText.toLowerCase();

if(productName.includes(searchValue)){
card.style.display = "block";
}else{
card.style.display = "none";
}

});

});

/* FEATURES */

const features = [
{
img:"images/image 4.jpg",
title:"Fresh And Organic"
},
{
img:"images/image 5.jpg",
title:"Free Delivery"
},
{
img:"images/image 6.jpg",
title:"Easy Payment"
}
];

const featureContainer = document.getElementById("features");

features.forEach(f => {

featureContainer.innerHTML += `
<div class="card">
<img src="${f.img}">
<h3>${f.title}</h3>
<p>Lorem ipsum dolor sit amet</p>
</div>
`;

});


/* PRODUCTS */

const products = [
{
img:"images/image 8.jpg",
name:"Fresh Onion",
price:"4.99 - 10.99"
},
{
img:"images/image 10.jpg",
name:"Fresh Carrot",
price:"4.99 - 10.99"
},
{
img:"images/fresh-green-apple-fruit.webp",
name:"Fresh Green Apple",
price:"4.99 - 10.99"
},
{
img:"images/image 24.jpg",
name:"Fresh Watermelon",
price:"4.99 - 10.99"
},
{
img:"images/image 27.jpg",
name:"Fresh Brinjal",
price:"4.99 - 10.99"
},
{
img:"images/istockphoto-477836156-612x612.jpg",
name:"Fresh Orange",
price:"4.99 - 10.99"
}
];

/* FIXED ID HERE */

const productContainer = document.getElementById("products");

products.forEach(product => {

productContainer.innerHTML += `

<div class="card">

<img src="${product.img}">

<h3>${product.name}</h3>

<p class="price">$${product.price}</p>

<button class="addCart">Add to Cart</button>

</div>

`;

});


/* ADD TO CART FUNCTION */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.addEventListener("click", function(e){

if(e.target.classList.contains("addCart")){

const card = e.target.parentElement;

const name = card.querySelector("h3").innerText;
const price = card.querySelector(".price").innerText.replace("$","");
const img = card.querySelector("img").src;

cart.push({
name:name,
price:price,
img:img,
qty:1
});

localStorage.setItem("cart", JSON.stringify(cart));

window.location.href = "cart.html";

}

});


/* CATEGORIES */

const categories = [
{
img:"images/image 30.jpg",
name:"Fresh Vegetables"
},
{
img:"images/image 32.jpg",
name:"Dairy Products"
},
{
img:"images/image 31.jpg",
name:"Fresh Fruits"
},
{
img:"images/image 13.jpg",
name:"Fresh Meat"
}
];

const categoryContainer = document.getElementById("categories");

categories.forEach(c => {

categoryContainer.innerHTML += `
<div class="card">
<img src="${c.img}">
<h3>${c.name}</h3>
<button class="btn">Show More</button>
</div>
`;

});


const reviews = [

{
img:"images/pngtree-user-profile-avatar-png-image_10211469.png",
name:"John Deo",
rating:4
},

{
img:"images/pngtree-user-profile-avatar-png-image_10211471.png",
name:"John Deo",
rating:5
},

{
img:"images/userprofile.png",
name:"John Deo",
rating:4
}

];

const reviewContainer = document.getElementById("reviewContainer");

reviews.forEach(review => {

let stars = "";

for(let i=1;i<=5;i++){
stars += i <= review.rating ? "★" : "☆";
}

reviewContainer.innerHTML += `

<div class="review-card">

<img src="${review.img}">

<p>
Lorem ipsum dolor sit amet consectetur adipisicing elit.
Dolorum tenetur!
</p>

<h3>${review.name}</h3>

<div class="stars">${stars}</div>

</div>

`;

});

const reviewTrack = document.getElementById("reviewContainer");

let reviewPosition = 0;

function slideReviews(){

reviewPosition += 360;

if(reviewPosition >= reviewTrack.scrollWidth){
reviewPosition = 0;
}

reviewTrack.style.transform = `translateX(-${reviewPosition}px)`;

}

setInterval(slideReviews,3000);

const blogs = [

{
img:"images/Frame 56.jpg",
title:"Fresh And Organic vegetables And Fruits",
date:"1st May,2021"
},

{
img:"images/Frame 2812.jpg",
title:"Fresh And Organic vegetables And Fruits",
date:"1st May,2021"
},

{
img:"images/Frame 2813.jpg",
title:"Fresh And Organic vegetables And Fruits",
date:"1st May,2021"
}

];

const blogContainer = document.getElementById("blogContainer");

blogs.forEach(blog => {

blogContainer.innerHTML += `

<div class="blog-card">

<img src="${blog.img}">

<div class="blog-content">

<div class="blog-meta">

<span>👤 By Admin</span>
<span>📅 ${blog.date}</span>

</div>

<h3>${blog.title}</h3>

<p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

<button class="blog-btn">Read More</button>

</div>

</div>

`;

});


/* SUBSCRIBE FUNCTION */

function subscribe(){

const email = document.querySelector(".footer-newsletter input").value;

if(email){

const img = document.createElement("img");

img.src = "images/thank-you-card-with-hand-painted-watercolour-design_1048-20661.avif";

img.alt = "Thank you";

img.style.width = "200px";
img.style.display = "block";
img.style.margin = "20px auto";

document.body.appendChild(img);

alert("Subscribed with " + email);

}else{

alert("Please enter a valid email.");

}

}


function searchProduct(event) {
  if (event.key === "Enter") {
    let value = document.getElementById("searchBox").value;
    window.location.href = "category.html?search=" + value;
  }
}
// ✅ Define products properly
[
  { name: "Apple", category: "fruit" },
  { name: "Carrot", category: "vegetable" },
  { name: "Onion", category: "vegetable" }
];

// ✅ Get search value FIRST
const params = new URLSearchParams(window.location.search);
const searchValue = params.get("search");

// ✅ Get result div
const result = document.getElementById("result");

// ✅ Run filter only if value exists
if (searchValue) {
  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  displayProducts(filtered);
}

// ✅ Display function
function displayProducts(items) {
  result.innerHTML = "";

  if (items.length === 0) {
    result.innerHTML = "<p>No products found</p>";
    return;
  }

  items.forEach(item => {
    result.innerHTML += `<p>${item.name}</p>`;
  });
}


