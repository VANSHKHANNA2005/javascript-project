const{filterActiveUsers, findDuplicateEmails, validateUserData,skipWeekendDates,groupSeatsByFloor} = require('./excercise');

// creating a sample dataset for testing
const users = [
    { name: "VANSH", email: "vanshkhanna1771@gmail.com", active: true },
    { name: "ABHISHEK", email: "abhishek@gmail.com", active: false },
    { name: "RAHUL", email: "rahul@gmail.com", active: true },
    { name: "ROHIT", email: "rohit@gmail.com", active: true },
];

// TEST-1 Positive test case for filterActiveUsers
const activeUsers = filterActiveUsers(users);
console.log(activeUsers.length===3 ? "TEST-1 Passed"  : "TEST-1 Failed");

// TEST-2 Positive test case for findDuplicateEmails
const duplicateEmails = findDuplicateEmails(users);
console.log(duplicateEmails.length===0 ? "TEST-2 Passed" : "TEST-2 Failed");

// TEST-3 Negative test case for validateUserData
try {
    validateUserData({ name: "VANSH" });
    console.log("TEST-3 Failed");
} catch (error) {
    console.log("TEST-3 Passed");
}
// TEST-4 Positive test case for skipWeekendDates

const dates = [new Date("2026-06-10"), new Date("2026-06-11"), new Date("2026-06-12")];
const filteredDates = skipWeekendDates(dates);
console.log(filteredDates.length===1 ? "TEST-4 Passed" : "TEST-4 Failed");

// TEST-5 Positive test case for groupSeatsByFloor
const seats = [
    { name: "VANSH", floor: 1 },
    { name: "ABHISHEK", floor: 2 },
    { name: "RAHUL", floor: 1 },
    { name: "ROHIT", floor: 2 },
];
const groupedSeats = groupSeatsByFloor(seats);
console.log(groupedSeats[1].length===2 && groupedSeats[2].length===2 ? "TEST-5 Passed" : "TEST-5 Failed");