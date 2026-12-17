// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

const isEvenFriends = friends % 2 === 0;
const isZeroLeftover = leftover === 0;
const canPayShare = wallet >= eachShare && bill > 0;
const invalidNumber = Number("ten");
// Number("ten") returns NaN (Not-a-Number), because "ten" cannot be converted into a valid numeric value.

console.log("Bill:", bill);
console.log("Each friend pays:", eachShare);
console.log("Leftover:", leftover);
console.log("Even number of friends:", isEvenFriends);
console.log("Exact split (zero leftover):", isZeroLeftover);
console.log("Can pay share and bill > 0:", canPayShare);
console.log("Number(\"ten\"):", invalidNumber);
