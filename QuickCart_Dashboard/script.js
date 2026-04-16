const API = "https://fakestoreapi.com/products";

let allProducts = [];
let filteredProducts = [];
let cartCount = 0;

// Fetch products
async function fetchProducts() {
    try {
        document.getElementById("loader").style.display = "block";

        const res = await fetch(API);
        const data = await res.json();

        allProducts = data;
        filteredProducts = data;

        renderProducts(data);
        populateCategories(data);

        document.getElementById("loader").style.display = "none";
    } catch (error) {
        document.getElementById("loader").style.display = "none";
        document.getElementById("error").innerText = "Failed to load products!";
    }
}

// Render products
function renderProducts(products) {
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    products.forEach(product => {
        const card = `
      <div class="col-md-3 mb-4">
        <div class="card h-100 p-2">
          <img src="${product.image}" class="card-img-top">
          <div class="card-body">
            <h6>${product.title.substring(0, 40)}...</h6>
            <p>₹${product.price}</p>
            <p class="text-muted">${product.category}</p>

            <button class="btn btn-sm btn-primary" onclick="showDetails(${product.id})">
              View
            </button>

            <button class="btn btn-sm btn-success" onclick="addToCart()">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
        container.innerHTML += card;
    });
}

// Categories
function populateCategories(products) {
    const categories = [...new Set(products.map(p => p.category))];
    const dropdown = document.getElementById("categoryFilter");

    categories.forEach(cat => {
        dropdown.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
}

// Filter
document.getElementById("categoryFilter").addEventListener("change", function() {
    const value = this.value;

    filteredProducts = value === "all" ?
        allProducts :
        allProducts.filter(p => p.category === value);

    renderProducts(filteredProducts);
});

// Search
document.getElementById("searchInput").addEventListener("input", function() {
    const text = this.value.toLowerCase();

    const result = filteredProducts.filter(p =>
        p.title.toLowerCase().includes(text)
    );

    renderProducts(result);
});

// Sort
document.getElementById("sortOption").addEventListener("change", function() {
    let sorted = [...filteredProducts];

    if (this.value === "low") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (this.value === "high") {
        sorted.sort((a, b) => b.price - a.price);
    }

    renderProducts(sorted);
});

// Modal
function showDetails(id) {
    const product = allProducts.find(p => p.id === id);

    document.getElementById("modalTitle").innerText = product.title;
    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalDesc").innerText = product.description;
    document.getElementById("modalPrice").innerText = product.price;
    document.getElementById("modalRating").innerText = product.rating.rate;

    new bootstrap.Modal(document.getElementById("productModal")).show();
}

// Cart
function addToCart() {
    cartCount++;
    document.getElementById("cartCount").innerText = cartCount;
}

// Init
fetchProducts();