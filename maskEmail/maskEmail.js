//This function masks the username of an email except the first and last le
function maskEmail(email){
    let atIndex = email.indexOf("@");
    let userName = email.slice(0, atIndex);
    let domain = email.slice(atIndex);
    let maskedEmail = userName[0] + "*".repeat(userName.length - 2) + userName[userName.length - 1];
    return maskedEmail + domain;
}

// Test the function
let email = "timetocode@gmail.com";
console.log(maskEmail(email));