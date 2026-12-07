// ==========================================
// WEEK 5 - DAY 3
// MODERN JAVASCRIPT (ES6+)
// ==========================================

// PART 1: DESTRUCTURING DRILLS

// Question 1: Array Destructuring

const rgb = [255, 128, 0];

const [red, green, blue] = rgb;

console.log("RGB COLORS");
console.log("Red:", red);
console.log("Green:", green);
console.log("Blue:", blue);


// Question 2: Array Destructuring with Rest

const positions = ["gold", "silver", "bronze", "4th", "5th"];

const [first, second, third, ...others] = positions;

console.log("\nMEDAL POSITIONS");
console.log("First:", first);
console.log("Second:", second);
console.log("Third:", third);
console.log("Others:", others);


// Question 3: Object Destructuring

const movie = {
    title: "Inkotanyi",
    year: 2023,
    rating: {
        imdb: 8.1
    }
};

const {
    title,
    year: releaseYear,
    rating: { imdb },
    director = "Unknown"
} = movie;

console.log("\nMOVIE DETAILS");
console.log("Title:", title);
console.log("Release Year:", releaseYear);
console.log("IMDB Rating:", imdb);
console.log("Director:", director);


// Question 4: Destructuring Function Parameters

function describePlace({ name, district, population = "unknown" }) {
    return `${name} is located in ${district}. Population: ${population}.`;
}

console.log("\nPLACE DESCRIPTION");

console.log(describePlace({
    name: "Kigali",
    district: "Gasabo",
    population: 500000
}));

console.log(describePlace({
    name: "Huye",
    district: "Huye"
}));


// Question 5: Object.entries() with Destructuring

const scores = {
    JavaScript: 90,
    React: 85,
    Networking: 95,
    HTML: 88
};

console.log("\nSTUDENT SCORES");

for (const [subject, score] of Object.entries(scores)) {
    console.log(`${subject}: ${score}`);
}


// Question 6: Swap Variables with Destructuring

let a = 10;
let b = 20;

console.log("\nBEFORE SWAPPING");
console.log("a:", a);
console.log("b:", b);

[a, b] = [b, a];

console.log("\nAFTER SWAPPING");
console.log("a:", a);
console.log("b:", b);