function showAboutImage() {
  const container = document.getElementById("aboutus-image");
  container.innerHTML = ""; // clear old image if any

  const img = document.createElement("img");
  img.src = "images/shoppingtrolley.jpg"; // place your illustration in 'images' folder
  img.alt = "About Us Illustration";

  container.appendChild(img);

  alert("About Us illustration displayed!");
}
