// filtering active users 

function filterActiveUsers(users) {
    return users.filter(user => user.active=== true);
}
// finding duplicate email 

function findDuplicateEmails(users) {
    const seenEmails = new Set();
    const duplicateEmails = [];
    users.forEach(user => {
        if (seenEmails.has(user.email)) {
            duplicateEmails.push(user.email);
        } else {
            seenEmails.add(user.email);
        }
    });
    return duplicateEmails;
}
// returning error when data is missing 

function validateUserData(user) {
    if (!user.name || !user.email) {
        throw new Error("Missing required user data: name and email are required.");
    }
    return true;
}

// exproting functions for use in other modules
module.exports = {
    filterActiveUsers,
    findDuplicateEmails,
    validateUserData,
    skipWeekendDates,
    groupSeatsByFloor
};
// Skipping weekend dates 

function skipWeekendDates(dates){
    return dates.filter(date => {
        const day = date.getDay();
        return day !== 0 && day !== 6; // 0 is Sunday and 6 is Saturday
    });
}
// Grouping seats by floor 

function groupSeatsByFloor(seats) {
    return seats.reduce((grouped, user )=> {
        const floor = user.floor;
        if (!grouped[floor]) {
            grouped[floor] = [];
        }        grouped[floor].push(user.name);
        return grouped;
    }, {});
}