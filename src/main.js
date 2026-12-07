import { products } from "./data.js";
import { productCard } from "./templates.js";

const productsContainer = document.querySelector("#products-container");

productsContainer.innerHTML = products
    .map(product => productCard(product))
    .join("");

console.log(`Displayed ${products.length} products.`);