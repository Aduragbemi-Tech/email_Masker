let  email = "apple.pie@example.com";
function maskEmail(email) {
  const atIndex = email.indexOf("@");

  
  const username = email.slice(0, atIndex); 
  const domain = email.slice(atIndex); 

  const firstChar = username[0];
  const lastChar = username[username.length - 1];
  const mask = "*".repeat(username.length - 2);

  return firstChar + mask + lastChar + domain;
}

console.log(maskEmail(email));
console.log(maskEmail("freecodecamp@example.com")); 
console.log(maskEmail("info@test.dev"));            
console.log(maskEmail("user@domain.org"));