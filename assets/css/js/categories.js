const products = [

{
name:"Carrot",
price:8.99,
img:"images/image 10.jpg",
category:"vegetables"
},

{
name:"Potato",
price:8.99,
img:"images/image 15.jpg",
category:"vegetables"
},

{
name:"Watermelon",
price:8.99,
img:"images/image 24.jpg",
category:"fruits"
},

{
name:"Orange",
price:8.99,
img:"images/istockphoto-477836156-612x612.jpg",
category:"fruits"
},

{
name:"Milk",
price:8.99,
img:"images/image 38.jpg",
category:"dairy"
},

{
name:"Cheese",
price:8.99,
img:"images/image 42.jpg",
category:"dairy"
},

{
name:"Chicken",
price:8.99,
img:"images/image 64.jpg",
category:"meat"
},

{
name:"Beef",
price:8.99,
img:"images/image 63.jpg",
category:"meat"
},
{
name:"Green Apple",
price:8.99,
img:"images/fresh-green-apple-fruit.webp",
category:"fruits"
},
{
name:"Radish",
price:8.99,
img:"images/image 18.jpg",
category:"vegtables"
},
{
name:"Beef",
price:8.99,
img:"images/image 13.jpg",
category:"meat"
},
{
name:"Cabbage",
price:8.99,
img:"images/image 14.jpg",
category:"vegetables"
},
{
name:"Fish",
price:8.99,
img:"images/image 65.jpg",
category:"meat"
},
{
name:"Radish",
price:8.99,
img:"images/image 18.jpg",
category:"vegetables"
},
{
name:"Pineapple",
price:8.99,
img:"images/image 22.jpg",
category:"frutis"
},
{
name:"Apple",
price:8.99,
img:"images/image 26.jpg",
category:"fruits"
},
{
name:"Papaya",
price:8.99,
img:"images/image 28.jpg",
category:"fruits"
},
{
name:"Milk",
price:8.99,
img:"images/image 38.jpg",
category:"dairy"
},
{
name:"Tomato",
price:8.99,
img:"images/image 43.jpg",
category:"vegetables"
},
{
name:"Chilli",
price:8.99,
img:"images/image 44.jpg",
category:"vegetables"
},
{
name:"Ladies Finger",
price:8.99,
img:"images/image 45.jpg",
category:"vegetables"
},
{
name:"Banana",
price:8.99,
img:"images/image 52.jpg",
category:"fruits"
},
{
name:"Apple",
price:8.99,
img:"images/image 53.jpg",
category:"fruits"
},
{
name:"Jackfruit",
price:8.99,
img:"images/image 54.jpg",
category:"fruits"
},
{
name:"Cheese",
price:8.99,
img:"images/image 56.jpg",
category:"dairy"
},
{
name:"Crab",
price:8.99,
img:"images/image 70.jpg",
category:"meat"
}
];

const productGrid = document.getElementById("productGrid");


function displayProducts(list){

productGrid.innerHTML="";

list.forEach(p=>{

productGrid.innerHTML += `

<div class="product-card">

<div class="heart" onclick="toggleHeart(this)">❤</div>

<img src="${p.img}">

<div class="price">$${p.price}</div>

<div class="product-name">${p.name}</div>

<button class="buy-btn">Buy Now</button>

</div>

`;

});

}


displayProducts(products);



function filterProducts(category){

const filtered = products.filter(p => p.category === category);

displayProducts(filtered);

}


function toggleHeart(el){

el.classList.toggle("active");

}

  