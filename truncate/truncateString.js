/*This function shortens a string to a specified length and adds "..." at the end 
if the string is longer than that length. If the string is shorter or equal, 
it returns the original string unchanged.
*/

function truncateString(str, leng){
  if(str.length > leng){
    return str.slice(0, leng) + "..."
  }
  else 
    return str;
}
var result = truncateString("how are you?", 5)
console.log(result);