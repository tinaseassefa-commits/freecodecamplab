// This function checks if the input year is a leap year or not

var year = 2024;
// If the year is divisible by 4 and not 100, or divisible by 400, it’s a leap year
function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return `${year} is a leap year`;
  } else {
    return `${year} is not a leap year`;
  }
}

var result = isLeapYear(year);
console.log(result);