//This program helps in managing lunch options
var lunches = [];

// Adds a lunch item to the end of the lunches array and returns the updated array
function addLunchToEnd(lunches, str){
  lunches.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return lunches;
}

// Adds a lunch item to the start of the lunches array and returns the updated array
function addLunchToStart(lunches, str){
  lunches.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`);
  return lunches;
}

//Removes a lunch item from the end of the lunches array
function removeLastLunch(lunches){
  var poped= lunches.pop()
  if(poped){
    console.log(`${poped} removed from the end of the lunch menu.`)
  }
  else{
    console.log("No lunches to remove.")
  }
  return lunches;
}

// Removes a lunch item from the start of the lunches array and returns the updated array
function removeFirstLunch(lunches){
  var shifted = lunches.shift();
  if(shifted){
    console.log(`${shifted} removed from the start of the lunch menu.`);
  }
  else {
    console.log("No lunches to remove.");
  }
  return lunches;
}

//Selects a random lunch item from the lunch menu
function getRandomLunch(lunches){
  let randomLunch = lunches[Math.floor(Math.random() * lunches.length)];
    if(randomLunch){
    console.log(`Randomly selected lunch: ${randomLunch}`);
  }
  else{
    console.log("No lunches available.");
  }
}

//This function shows the list of lunch items on menu
function showLunchMenu (lunches){
  if(lunches.length > 0){
    console.log(`Menu items: ${lunches.join(", ")}`)
  }
  else{
    console.log("The menu is empty.");
  }
}