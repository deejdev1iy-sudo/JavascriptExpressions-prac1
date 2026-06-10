//! Created variables with their prices
let booksPrice = 15;
let tshirtPrice = 10;

//! Variables to store the quantity of books and t-shirts been purchased
let booksQuantity = 2;
let tshirtQuantity = 3;

//! Variable to store the tax-rate as a decimal and store the shipping fee
let taxRate = 0.08;
let shippingFee = 5;

//! Calculate the subtotal cost of books by multilpying the price per book by the quantity purchased
let booksSubtotal =  booksPrice * booksQuantity;

//! Calculate the subtotal cost of tshirts by multiplying the price per t-shirts by the quantity purchased
let tshirtSubtotal = tshirtPrice * tshirtQuantity;

//! Calculate the total cost of all items before tax and shipping
let subTotal = booksSubtotal + tshirtSubtotal;

//! Expression to calculate the tax amount
let taxAmount = subTotal * taxRate;

//! Calculate the total cost of your order
let totalCost = subTotal + taxAmount + shippingFee;

//! Output the total cost fo your order to the console
console.log("The Total cost of your order is:$" + totalCost);






