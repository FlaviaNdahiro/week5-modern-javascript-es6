
import { products } from "./data.js";
import { productCard } from "./templates.js";

const productsContainer = document.querySelector("#products-container");
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const resultsCount = document.querySelector("#results-count");

function displayProducts(productList) {
    productsContainer.innerHTML = productList
        .map(product => productCard(product))
        .join("");

    resultsCount.textContent =
        `Showing ${productList.length} of ${products.length} products.`;
}

function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

displayProducts(products);
