// Task 1 - Student Registration
let student = {
  name: "Supriya",
  age: 22,
  department: "Computer Science",
  courseFee: 50000,
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Department:", student.department);
console.log("Course Fee:", student.courseFee);

if (student.age >= 18) {
  console.log("Eligible");
} else {
  console.log("Not Eligible");
}

{/*output
    Name: Supriya
    Age: 22
    Department: Computer Science
    Course Fee: 50000
    Eligible  */}



// Task 2 - Employee Salary Calculator
function salary(basicSalary, bonus, deduction) {
    let totalSalary = basicSalary + bonus - deduction;
    console.log("Total Salary:", totalSalary);
}
salary(45000, 25500, 8000);

{/* output
   Total Salary: 62500
 */}




// Task 3 - Shopping Cart
let cart = ["Laptop", "Mouse", "Keyboard", "Headphone"];

cart.push("Speaker");
cart.pop();
console.log(cart);
console.log("First Product:", cart[0]);
console.log("Last Product:", cart[cart.length - 1]);

{/* output
    ['Laptop', 'Mouse', 'Keyboard', 'Headphone']
    First Product: Laptop
    Last Product: Headphone */}



// Task-4 Login Validation (If Else)
let username = "admin";
let password = "12345";

if (username == "admin" && password == "123456") {
    console.log("Login Success");
} else {
    console.log("Invalid Username or Password");
}


// Task 5 - Movie Ticket
let Age = 22;
let result = Age >= 18 ? "Eligible" : "Not Eligible";

console.log(result);

{/* output
    Eligible
 */}



// Task 6 - Employee Search
let employees = [
    { name: "Priya", salary: 30000 },
    { name: "Supriya", salary: 45000 },
    { name: "Vaishu", salary: 60000 }
];

let employee = employees.find(emp => emp.name === "Supriya");

console.log(employee);

{/* output 
    {name: 'Supriya', salary: 45000} */}



// Task 7 - Product Filter
let products = [
  { name: "Mouse", price: 400 },
  { name: "Keyboard", price: 800 },
  { name: "Pen Drive", price: 450 },
  { name: "Monitor", price: 12000 }
];

let filteredProducts = products.filter(product => product.price < 500);

console.log(filteredProducts);



// Task 8 - Student Marks
let marks = [80, 78, 82, 54, 27];
let updatedMarks = marks.map(mark => mark + 5);

console.log(updatedMarks); 

{/* output
     [85, 83, 87, 59, 32]  */}



// Task 9 - Attendance Checker
 let Attendance = [70, 81, 50, 65];

console.log(Attendance.every(function(Attendance) { return Attendance > 50; }));

{/* output
    false  */}




// Task 10 - OTP Generator
 let otp = Math.floor(Math.random() * 900000) + 100000;

console.log(otp);

{/* output
    772076
 */}




// Task 11 - Password Checker
let password = "Supri@1234";

let hasLength = password.length >= 8;
let hasNumber = /[0-9]/.test(password);
let hasUpperCase = /[A-Z]/.test(password);
let hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

if (hasLength && hasNumber && hasUpperCase && hasSpecialChar) {
  console.log("Strong Password");
} else {
  console.log("Weak Password");
}

{/* output
    Strong Password
 */}



// Task 12 - Product Search
let products = ["Laptop", "Mobile", "Watch", "Camera"];

let searchProduct = "Mobile";

if (products.includes(searchProduct)) {
  console.log("Available");
} else {
  console.log("Not Available");
}

{/* output 
    Available */}



// Task 13 - Digital Clock
 setInterval(function () {
    console.log(new Date().toLocaleTimeString());
}, 1000);

{/* output
    10:35:24 
    10:35:25 
    10:35:26 
    10:35:27  */}



// Task 14 - Countdown
 let count = 10;

let timer = setInterval(function () {
    console.log(count);
    count--;

      if (count < 0) {
    clearInterval(timer);
    console.log("Time's Up!");
  }
}, 1000);

{/* output
    10
    9
    8
    7
    6
    5
    4
    3
    2
    1
    0
    Time's Up! */}



// Task 15 - Fetch API
fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    products.forEach(product => {
      console.log("Product:", product.Name);
      console.log("Price: ₹" + product.price);
      console.log("Image:", product.image);
    });
  })
  .catch(error => {
    console.log("Error:", error);
  });



// Task 16 - Employee Dashboard
let salaryList = [30000, 40000, 60000];

let total = salaryList.reduce(function(sum, salary) {
    return sum + salary;
}, 0);

console.log("Total:", total);
console.log("Average:", total / salaryList.length);
console.log("Highest:", Math.max(...salaryList));

{/* output
    Total: 130000
    Average: 43333.333333333336
    Highest: 60000  */}




// // Task 17 - Food Order
let order = ["Pizza", "Burger", "Fries"];

console.log("Current Order:", order);
order.push("Shawarma");

order.splice(1, 1); 

console.log("Updated Order:", order);

console.log("Total Items:", order.length);

let pricePerItem = 150;
let bill = order.length * pricePerItem;

console.log("Total Bill: " + bill);

{/* output

    Current Order:
    [ 'Pizza', 'Burger', 'Fries' ]

    Updated Order:
    [ 'Pizza', 'Fries', 'Shawarma' ]

    Total Items: 3

    Total Bill: 450 */}



// Task 18 - Bank Account
let balance = 10000;

function deposit(amount) { balance = balance + amount; }

function withdraw(amount) { balance = balance - amount; }

deposit(5000);
withdraw(2000);

console.log(balance);

{/* output
    13000 */}



// Task 19 - To-Do List
let tasks = ["Study JavaScript", "Exercise"];

function addTask(task) {  tasks.push(task);}

function deleteTask(index) {tasks.splice(index, 1);}

function updateTask(index, newTask) { tasks[index] = newTask;}

function showTasks() { console.log(tasks);}

showTasks();
addTask("Read React");
showTasks();
updateTask(1, "Go for Walk");
showTasks();
deleteTask(0);
showTasks();

{/* output
    ['Study JavaScript', 'Exercise']
    ['Study JavaScript', 'Exercise', 'Read React']
    ['Study JavaScript', 'Go for Walk', 'Read React']
    ['Go for Walk', 'Read React'] */}



// Task 20 - Product Management
let products = [
  {
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    stock: 5
  },
  {
    name: "Mouse",
    price: 500,
    category: "Electronics",
    stock: 20
  },
  {
    name: "Chair",
    price: 3000,
    category: "Furniture",
    stock: 10
  }
];


products.push({
  name: "Keyboard",
  price: 1500,
  category: "Electronics",
  stock: 15
});

let product = products.find(item => item.name === "Mouse");

let electronics = products.filter(
  item => item.category === "Electronics"
);

let totalStock = products.reduce(
  (total, item) => total + item.stock,
  0
);


let inventoryValue = products.reduce(
  (total, item) => total + item.price * item.stock,
  0
);

console.log("Search Product:");
console.log(product);
console.log("\nElectronics Products:");
console.log(electronics);
console.log("\nTotal Stock:", totalStock);
console.log("Total Inventory Value: ₹" + inventoryValue);