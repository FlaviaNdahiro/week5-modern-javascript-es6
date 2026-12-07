
import { products } from "./data.js";
import { productCard } from "./templates.js";

const productsContainer = document.querySelector("#products-container");
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const sortFilter = document.querySelector("#sort-filter");
const resultsCount = document.querySelector("#results-count");

function displayProducts(productList) {
    if (productList.length === 0) {
        productsContainer.innerHTML = `
            <p class="empty-message">No products found. Try another search.</p>
        `;
    } else {
        productsContainer.innerHTML = productList
            .map(product => productCard(product))
            .join("");
    }

    resultsCount.textContent =
        `Showing ${productList.length} of ${products.length} products.`;
}

function filterAndSortProducts() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedSort = sortFilter.value;

    let filteredProducts = products.filter(product => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (selectedSort === "name-asc") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    } else if (selectedSort === "price-asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (selectedSort === "price-desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterAndSortProducts);
categoryFilter.addEventListener("change", filterAndSortProducts);
sortFilter.addEventListener("change", filterAndSortProducts);

displayProducts(products);
