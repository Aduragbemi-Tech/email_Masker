let  email = "apple.pie@example.com";
function maskEmail(email) {
  let atIndex = email.indexOf("@");

  
  let username = email.slice(0, atIndex); 
  let domain = email.slice(atIndex); 

  let firstChar = username[0];
  let lastChar = username[username.length - 1];
  let mask = "*".repeat(username.length - 2);

  return firstChar + mask + lastChar + domain;
}

console.log(maskEmail(email));
console.log(maskEmail("freecodecamp@example.com")); 
console.log(maskEmail("info@test.dev"));            
console.log(maskEmail("user@domain.org"));