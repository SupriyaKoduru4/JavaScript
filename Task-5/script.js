// Student Registration
let studentName = "supriya";
let department = "CSE";
let cgpa = 9.6;

console.log("Student Name :", studentName);
console.log("Department :", department);
console.log("CGPA :", cgpa);
console.log("Status :", cgpa >= 7 ? "Eligible" : "Not Eligible");

{/* output
    Student Name : supriya
    Department : CSE
    CGPA : 9.6
    Status : Eligible */}




// Task 2 - Online Shopping Bill
let productPrice = 2500;
let quantity = 3;
let total = productPrice * quantity;
let discount = total > 5000 ? total * 10 / 100 : 0;
let finalPrice = total - discount;

console.log("Total :", total);
console.log("Discount :", discount);
console.log("Final Price :", finalPrice);

{/* output
    Total : 7500
    Discount : 750
    Final Price : 6750 */}





// Task 3 - Employee Salary
let basicSalary = 35000;
let bonus = 5000;
let tax = 3000;
let netSalary = basicSalary + bonus - tax;

console.log("Basic Salary :", basicSalary);
console.log("Bonus :", bonus);
console.log("Tax :", tax);
console.log("Net Salary :", netSalary);

{/* output
    Basic Salary : 35000
    Bonus : 5000
    Tax : 3000
    Net Salary : 37000 */}





// Task 4 - Movie Ticket Booking
let movie = "pedhi";
let ticketPrice = 350;
let tickets = 8;
let total = ticketPrice * tickets;

console.log("Movie :", movie);
console.log("Tickets :", tickets);
console.log("Total :", total);

{/* output
    Movie : pedhi
    Tickets : 8
    Total : 2800 */}





// Task 5 - Login System
let username = "Supriya";
let password = "1234";

if (username === "Supriya" && password === "1234") {
    console.log("Login Success");
} else {
    console.log("Invalid Username or Password");
}

{/* output -> Login Success */}






// Task 6 - Electricity Bill
let units = 250;
let bill = 0;

if (units <= 100) {
    bill = units * 5;
} else if (units <= 200) {
    bill = (100 * 5) + ((units - 100) * 7);
} else {
    bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
}
console.log("Electricity Bill :", bill);

{/* output -> Electricity Bill : 1700 */}





// Task 7 - Restaurant Order
let menu = ["Dosa", "Idly", "Poori", "Meals"];

console.log("First Item :", menu[0]);
console.log("Last Item :", menu[menu.length - 1]);
console.log("Total Items :", menu.length);

menu.push("Fried Rice");
menu.splice(menu.indexOf("Idly"), 1);

console.log("Updated Menu :", menu);

{/* output
    Updated Menu : (4) ['Dosa', 'Poori', 'Meals', 'Fried Rice'] */}





// Task 8 - Employee Object
let employee = {
    name: "Ravi",
    role: "Frontend Developer",
    salary: 40000
};

console.log("Employee Name :", employee.name);
console.log("Role :", employee.role);
console.log("Salary :", employee.salary);

{/* output
    Employee Name : Ravi
    Role : Frontend Developer
    Salary : 40000 */}





// Task 9 - Product Inventory
let products = [ "Mouse", "Keyboard", "Monitor", "CPU", "Speaker"];

for (let i = 0; i < products.length; i++) {
    console.log(i + 1, products[i]);
}

{/* output
    1 'Mouse'
    2 'Keyboard'
    3 'Monitor'
    4 'CPU'
    5 'Speaker'  */}





// Task 10 - Function
function calculateArea(length, width) {
    let area = length * width;
    return area;
}

console.log("Area =", calculateArea(20, 10));

{/* output -> Area = 200 */}





// Task 11 - Bank Deposit
let balance = 5000;

function deposit(amount) {
    balance += amount;
}
function withdraw(amount) {
    balance -= amount;
}

deposit(2000);
withdraw(1000);

console.log("Final Balance :", balance);

{/* output -> Final Balance : 6000  */}






// Task 12 - Callback Function
function addition(a, b) {
    return a + b;
}
function calculate(callback, a, b) {
    console.log(callback(a, b));
    console.log("Calculation Completed");
}

calculate(addition, 10, 20);

{/* output
    30 
    Calculation Completed */}






// Task 13 - Generator Function
function* couponGenerator() {
    yield "WELCOME10";
    yield "SAVE20";
    yield "SUPER30";
    yield "BIG50";
    yield "MEGA100";
}
let coupon = couponGenerator();

console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);

{/* output 
    WELCOME10
    SAVE20
    SUPER30
    BIG50
    MEGA100 */}






// Task 14 - Currying
function discountValue(a) {
    return function (b) {
        return function (c) {
            return a + b + c;
        };
    };
}

console.log(discountValue(10)(20)(30));

{/* output -> 60 */}






// Task 15 - Spread Operator
let frontend = ["HTML", "CSS", "JS"];
let backend = ["Node", "Express", "MongoDB"];

let fullStack = [...frontend, ...backend];

console.log(fullStack);

{/* output -> ['HTML', 'CSS', 'JS', 'Node', 'Express', 'MongoDB']  */}






// Task 16 - Rest Operator
function sum(...numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total = total + numbers[i];
    }
    return total;
}

console.log(sum(10, 20, 30, 40, 50));

{/* output -> 150 */}





// Task 17 - Array Destructuring
let colors = ["Red", "Blue", "Green", "Yellow"];

let [c1, c2, c3, c4] = colors;

console.log(c1);
console.log(c2);
console.log(c3);
console.log(c4);

{/* output 
    Red
    Blue
    Green
    Yellow */}





// Task 18 - Object Destructuring
 let user = {
    name: "Navi",
    city: "Salem",
    role: "Developer"
};
let { name, city, role } = user;

console.log(name);
console.log(city);
console.log(role);

{/* output
    Navi
    Salem
    Developer */}





// Task 19 - Shopping Cart
let cart = ["Mobile", "Laptop", "Watch"];
console.log(cart);

cart.push("TV");
console.log(cart);

cart.pop();
console.log(cart);

cart.shift();
console.log(cart);

cart.unshift("Bluetooth");
console.log(cart);

{/* output
    ['Mobile', 'Laptop', 'Watch', 'TV']
    ['Mobile', 'Laptop', 'Watch']
    ['Laptop', 'Watch']
    ['Bluetooth', 'Laptop', 'Watch']  */}




    
// Task 20 – Product Search
let products = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Speaker"
];

if (products.includes("Monitor")) {
    console.log("Product Available");
} else {
    console.log("Out of Stock");
}

{/* output -> Product Available */}