let products = {
  data: [
    { productName: "Regular White T-Shirt", category: "Topwear", price: "30", image: "assets/regular white t-shirt.jpg" },
    { productName: "Beige Short Skirt", category: "Bottomwear", price: "40", image: "assets/beige short skirt.jpg" },
    { productName: "Sporty SmartWatch", category: "Watch", price: "99", image: "assets/sporty smartwatch.jpg" },
    { productName: "Basic Knitted Top", category: "Topwear", price: "20", image: "assets/basic-knitted-top.jpg" },
    { productName: "Black Leather Jacket", category: "Jacket", price: "90", image: "assets/black leather jacket.jpg" },
    { productName: "Stylish Pink Trousers", category: "Bottomwear", price: "70", image: "assets/pink trouser.jpg" },
    { productName: "Brown Men's Jacket", category: "Jacket", price: "160", image: "assets/brown mens jacket.jpg" },
    { productName: "Comfy Gray Pants", category: "Bottomwear", price: "45", image: "assets/comfy gray pants.jpg" },
    { productName: "black-watch", category: "Watch", price: "95", image: "assets/black-watch.jpg" },

    { productName: "double-smart-watch", category: "Watch", price: "45", image: "assets/double-smart-watch.jpg" },
    

  ],
};

// CREATE CARDS
for (let i of products.data) {
  let card = document.createElement("div");
  card.classList.add("card", i.category, "hide");

  let imgContainer = document.createElement("div");
  imgContainer.classList.add("image-container");

  let image = document.createElement("img");
  image.src = i.image;
  imgContainer.appendChild(image);
  card.appendChild(imgContainer);

  let container = document.createElement("div");
  container.classList.add("container");

  let name = document.createElement("h5");
  name.classList.add("product-name");
  name.innerText = i.productName.toUpperCase();

  let price = document.createElement("h6");
  price.classList.add("product-price");
  price.innerText = "$" + i.price;

  container.appendChild(name);
  container.appendChild(price);
  card.appendChild(container);

  document.getElementById("products").appendChild(card);
}

// FILTER BY CATEGORY
function filterProduct(value) {
  let buttons = document.querySelectorAll(".button-value");
  buttons.forEach(btn =>
    btn.classList.toggle("active", value.toUpperCase() === btn.innerText.toUpperCase())
  );

  let cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    if (value === "all" || card.classList.contains(value)) {
      card.classList.remove("hide");
    } else {
      card.classList.add("hide");
    }
  });
}

// SEARCH FUNCTION
function searchProduct() {
  let searchInput = document.getElementById("search-input").value.toUpperCase();
  let names = document.querySelectorAll(".product-name");
  let cards = document.querySelectorAll(".card");

  names.forEach((name, index) => {
    if (name.innerText.includes(searchInput)) {
      cards[index].classList.remove("hide");
    } else {
      cards[index].classList.add("hide");
    }
  });
}

// SEARCH BUTTON
document.getElementById("search").addEventListener("click", searchProduct);

// ENTER KEY SEARCH
document.getElementById("search-input").addEventListener("keydown", e => {
  if (e.key === "Enter") searchProduct();
});

// LIVE SEARCH
document.getElementById("search-input").addEventListener("input", searchProduct);

// DEFAULT
window.onload = () => filterProduct("all");
