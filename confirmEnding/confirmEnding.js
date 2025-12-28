//This function checks if a string ends with the given target string.

function confirmEnding(str1, str2){
  if(str1.slice(-str2.length) === str2){
    return true;
  }
  else{
    return false;
  }
}
var result = confirmEnding("Open sesame", "sage");
console.log(result);