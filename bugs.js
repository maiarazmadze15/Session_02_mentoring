const discount = 5;
// TypeError - changing the value of a const variable
let price = 25;
price = price - discount;
// SyntaxError - closing a template literal
console.log(`Final price: ${price} GEL`);
console.log(`Discount: ${discount} GEL`);
let seat = 7;
// SyntaxError — Recreating a variable
seat = 8;
// ReferenceError - undeclared variable (Seat), it should be seat instead of Seat
console.log(seat);
