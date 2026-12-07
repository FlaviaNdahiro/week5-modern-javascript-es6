
import { products } from "./data.js";
import { productCard } from "./templates.js";

const productsContainer = document.querySelector("#products-container");
const searchInput = document.querySelector("#search-input");
const resultsCount = document.querySelector("#results-count");

function displayProducts(productList) {
    productsContainer.innerHTML = productList
        .map(product => productCard(product))
        .join("");

    resultsCount.textContent = `Showing ${productList.length} of ${products.length} products.`;
}

searchInput.addEventListener("input", (event) => {
    const searchTerm = event.target.value.toLowerCase().trim();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );

    displayProducts(filteredProducts);
});

displayProducts(products);
