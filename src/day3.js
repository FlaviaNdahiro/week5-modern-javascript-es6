
// ==========================================
// PART 1: DESTRUCTURING
// ==========================================

// 1. Array Destructuring
const rgb = [255, 128, 0];

const [red, green, blue] = rgb;

console.log("RGB COLORS");
console.log("Red:", red);
console.log("Green:", green);
console.log("Blue:", blue);

// 2. Array Destructuring with Rest
const medals = ["gold", "silver", "bronze", "4th", "5th"];

const [first, second, third, ...others] = medals;

console.log("\nMEDAL POSITIONS");
console.log("First:", first);
console.log("Second:", second);
console.log("Third:", third);
console.log("Others:", others);

// 3. Nested Object Destructuring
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

// 4. Function Parameter Destructuring
function describePlace({
    name,
    district,
    population = "unknown"
}) {
    return `${name} is located in ${district}. Population: ${population}.`;
}

console.log("\nPLACE DESCRIPTION");

console.log(
    describePlace({
        name: "Kigali",
        district: "Gasabo",
        population: 500000
    })
);

console.log(
    describePlace({
        name: "Huye",
        district: "Huye"
    })
);

// 5. Object.entries() Destructuring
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

// 6. Swapping Variables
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
// PART 2: SPREAD AND REST OPERATORS
// ==========================================

// 1. Array Spread and Removing Duplicates
const frontendSkills = ["HTML", "CSS", "JavaScript", "React"];
const backendSkills = ["Node.js", "Express", "JavaScript"];

const combinedSkills = [
    ...new Set([...frontendSkills, ...backendSkills])
];

console.log("\nCOMBINED SKILLS");
console.log(combinedSkills);

// 2. Object Spread Operator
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

// 3. Object Rest Syntax
const user = {
    name: "Flavia Ndahiro",
    email: "flavia@example.com",
    password: "secret123"
};

const { password, ...safeUser } = user;

console.log("\nSAFE USER DETAILS");
console.log(safeUser);

// Password is deliberately not displayed.

// 4. Immutable Array Operations
const tasks = [
    { id: 1, text: "Learn HTML", done: true },
    { id: 2, text: "Learn CSS", done: false },
    { id: 3, text: "Learn JavaScript", done: false }
];

function addTask(taskList, newTask) {
    return [...taskList, newTask];
}

function removeTask(taskList, taskId) {
    return taskList.filter(task => task.id !== taskId);
}

function toggleTask(taskList, taskId) {
    return taskList.map(task =>
        task.id === taskId
            ? { ...task, done: !task.done }
            : task
    );
}

function renameTask(taskList, taskId, newText) {
    return taskList.map(task =>
        task.id === taskId
            ? { ...task, text: newText }
            : task
    );
}

console.log("\nORIGINAL TASKS");
console.log(tasks);

const tasksAfterAdding = addTask(tasks, {
    id: 4,
    text: "Learn React",
    done: false
});

console.log("\nAFTER ADDING TASK");
console.log(tasksAfterAdding);

const tasksAfterRemoving = removeTask(tasks, 1);

console.log("\nAFTER REMOVING TASK");
console.log(tasksAfterRemoving);

const tasksAfterToggling = toggleTask(tasks, 2);

console.log("\nAFTER TOGGLING TASK");
console.log(tasksAfterToggling);

const tasksAfterRenaming = renameTask(
    tasks,
    3,
    "Learn Modern JavaScript"
);

console.log("\nAFTER RENAMING TASK");
console.log(tasksAfterRenaming);

// 5. Rest Parameters and reduce()
function average(...nums) {
    if (nums.length === 0) {
        return 0;
    }

    const total = nums.reduce((sum, number) => sum + number, 0);

    return total / nums.length;
}

console.log("\nAVERAGE CALCULATIONS");
console.log("Average of 10, 20, 30:", average(10, 20, 30));
console.log(
    "Average of 50, 70, 90, 100:",
    average(50, 70, 90, 100)
);
console.log("Average with no numbers:", average());


// ==========================================
// PART 3: TEMPLATE LITERALS AND MODULES
// ==========================================

// 1. Template Literals
const studentName = "Flavia Ndahiro";
const course = "Advanced Frontend Web Development";
const week = 5;
const day = 3;

const studentInfo = `
My name is ${studentName}.
I am studying ${course}.
This is Week ${week}, Day ${day}.
`;

console.log("\nSTUDENT COURSE INFORMATION");
console.log(studentInfo);

// 2. Dynamic HTML Template Literal
const product = {
    name: "Laptop",
    price: 750000,
    category: "Electronics"
};

const productHTML = `
    <div class="product-card">
        <h2>${product.name}</h2>
        <p>Price: ${product.price} RWF</p>
        <p>Category: ${product.category}</p>
    </div>
`;

console.log("\nPRODUCT HTML TEMPLATE");
console.log(productHTML);
