console.log("----------------- Restaurant table booking system ------------------");

// customer details
let customerName = "Supriya";
let phoneNumber = "8123456789";
let tableNumber = 3;
let persons = 6;
let bookingAmount = 3000;

// booking date
let bookingDate = new Date();

// Set booking date & time
bookingDate.setFullYear(2026);
bookingDate.setMonth(7);     
bookingDate.setDate(15);
bookingDate.setHours(19);
bookingDate.setMinutes(30);
bookingDate.setSeconds(0);

// current date
let today = new Date();

// day names
let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

// month names
let months = [
    "January","February","March","April","May","June","July","August","September","October","November","December"
];

console.log("\n-------- Customer Details --------");
console.log("Customer :", customerName);
console.log("Phone :", phoneNumber);
console.log("Table Number :", tableNumber);
console.log("Persons :", persons);

console.log("\n-------- Booking Details --------");
console.log("Booking Date :", bookingDate.toDateString());
console.log("Booking Day :", days[bookingDate.getDay()]);
console.log("Booking Month :", months[bookingDate.getMonth()]);
console.log("Booking Year :", bookingDate.getFullYear());

console.log(
    "Booking Time :",
    bookingDate.getHours() + ":" +
    bookingDate.getMinutes() + ":" +
    bookingDate.getSeconds()
);


// days left for booking
let diff = bookingDate - today;

let daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

console.log("\n-------- Booking Status --------");

if (daysLeft > 0) {
    console.log("Booking is after", daysLeft, "days");
}
else if (daysLeft == 0) {
    console.log("Booking is Today");
}
else {
    console.log("Booking Date is Over");
}

// weekend or weekday
console.log("\n-------- Booking Type --------");

if (bookingDate.getDay() == 0 || bookingDate.getDay() == 6) {
    console.log("Weekend Booking");
}
else {
    console.log("Weekday Booking");
}

// gst calculation
let gst = bookingAmount * 0.18;
let totalBill = bookingAmount + gst;

console.log("\n-------- Bill Details --------");
console.log("Food Amount :", bookingAmount);
console.log("GST (18%) :", gst);
console.log("Total Bill :", totalBill);

// reminder 
let reminderDate = new Date(bookingDate);

reminderDate.setDate(bookingDate.getDate() - 1);

console.log("\n-------- Reminder --------");
console.log("Reminder Date :", reminderDate.toDateString());

console.log("\n-------- Booking Conformed --------");



{/* output
----------------- Restaurant table booking system ------------------

-------- Customer Details --------
Customer : Supriya
Phone : 8123456789
Table Number : 3
Persons : 6

-------- Booking Details --------
Booking Date : Sat Aug 15 2026
Booking Day : Saturday
Booking Month : August
Booking Year : 2026
Booking Time : 19:30:0

-------- Booking Status --------
Booking is after 10 days

-------- Booking Type --------
Weekend Booking

-------- Bill Details --------
Food Amount : 3000
GST (18%) : 540
Total Bill : 3540

-------- Reminder --------
Reminder Date : Fri Aug 14 2026

-------- Booking Conformed --------  */}