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


// ==========================================
// PART 2: SPREAD AND REST DRILLS
// ==========================================

// Question 1: Merge Arrays and Remove Duplicates

const frontend = ["HTML", "CSS", "JavaScript", "React"];

const backend = ["JavaScript", "Node.js", "Express", "React"];

const allSkills = [...new Set([...frontend, ...backend])];

console.log("\nCOMBINED SKILLS");
console.log(allSkills);


// Question 2: Merge Objects Using Spread

const defaults = {
    theme: "light",
    language: "English",
    pageSize: 10
};

const userPrefs = {
    theme: "dark",
    pageSize: 20
};

const settings = {
    ...defaults,
    ...userPrefs
};

console.log("\nUSER SETTINGS");
console.log(settings);



// Question 3: Remove Password Using Rest

const user = {
    name: "Flavia Ndahiro",
    email: "flavia@example.com",
    password: "secret123"
};

const { password, ...safeUser } = user;

console.log("\nSAFE USER DETAILS");
console.log(safeUser);

console.log("Password:", password);

// Question 4: Immutable Task Updates

const tasks = [
    { id: 1, text: "Learn HTML", done: true },
    { id: 2, text: "Learn CSS", done: false },
    { id: 3, text: "Learn JavaScript", done: false }
];

// Add a task
const addTask = (tasks, newTask) => [...tasks, newTask];

// Remove a task
const removeTask = (tasks, id) => tasks.filter(task => task.id !== id);

// Toggle task completion
const toggleTask = (tasks, id) => tasks.map(task => task.id === id ? { ...task, done: !task.done } : task);

// Rename a task
const renameTask = (tasks, id, text) => tasks.map(task => task.id === id ? { ...task, text } : task);


console.log("\nORIGINAL TASKS");
console.log(tasks);

console.log("\nAFTER ADDING TASK");
console.log(addTask(tasks, { id: 4, text: "Learn React", done: false }));

console.log("\nAFTER REMOVING TASK");
console.log(removeTask(tasks, 1));

console.log("\nAFTER TOGGLING TASK");
console.log(toggleTask(tasks, 2));

console.log("\nAFTER RENAMING TASK");
console.log(renameTask(tasks, 3, "Learn Modern JavaScript"));

// Question 5: Average Using Rest Parameters

function average(...nums) {
    if (nums.length === 0) return 0;

    const total = nums.reduce((sum, num) => sum + num, 0);

    return total / nums.length;
}

console.log("\nAVERAGE CALCULATIONS");
console.log("Average of 10, 20, 30:", average(10, 20, 30));
console.log("Average of 50, 70, 90, 100:", average(50, 70, 90, 100));
console.log("Average with no numbers:", average());


// PART 3: TEMPLATE LITERALS

const studentName = "Flavia Ndahiro";
const course = "Advanced Frontend Web Development";
const week = 5;
const day = 3;

console.log("\nSTUDENT COURSE INFORMATION");

const introduction = `My name is ${studentName}.
I am studying ${course}.
This is Week ${week}, Day ${day}.`;

console.log(introduction);


// HTML TEMPLATE LITERALS

const product = {
    name: "Laptop",
    price: 750000,
    category: "Electronics"
};

const productCard = `
    <div class="product-card">
        <h2>${product.name}</h2>
        <p>Price: ${product.price} RWF</p>
        <p>Category: ${product.category}</p>
    </div>
`;

console.log("\nPRODUCT HTML TEMPLATE");
console.log(productCard);