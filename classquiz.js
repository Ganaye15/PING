const getMonthName = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
let i = 0
if (i >= 1 && i <= 12) {
    console.log(getMonthName[i - 1]);
} else {
    console.log("Invalid Month!");
}