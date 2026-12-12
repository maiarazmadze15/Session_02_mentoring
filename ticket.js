// Movie
const cinema = "Kino 10X";
const movie = "Space Crystal";
const hall = 3;
const time = "19:30";
console.log("Cinema: " + cinema);
console.log("Movie: " + movie);
console.log("Hall: " + hall);
console.log("Time: " + time);
// Guest
let guest = "Maia";
let row = 5;
let seat = 12;
let price = 15;
let isVIP = false;
// ticket with template literal
console.log(`
===== ${cinema} =====
Movie: ${movie}
Hall: ${hall} | Time: ${time}
Guest: ${guest}
Seat: row ${row}, seat ${seat}
Price: ${price} GEL
VIP: ${isVIP}
====================`);
// movie - string
// hall - number
// time - string
// isVIP - boolean
console.log(typeof movie, typeof hall, typeof time, typeof isVIP);
// friend's seat
let friendSeat = 13;
// switching seats
let temp = seat;
seat = friendSeat;
friendSeat = temp;
console.log("Your seat: " + seat + ", friend's seat: " + friendSeat);
// VIP status and price can be changed when updating the ticket
isVIP = true;
price = price + 10;
console.log("--- after upgrade ---");
console.log(`
===== ${cinema} =====
Movie: ${movie}
Hall: ${hall} | Time: ${time}
Guest: ${guest}
Seat: row ${row}, seat ${seat}
Price: ${price} GEL
VIP: ${isVIP}
====================`);

const friendOnePrice = 15;
const friendTwoPrice = 15;

const groupTotal = price + friendOnePrice + friendTwoPrice;

console.log(`Group total: ${groupTotal} GEL`);