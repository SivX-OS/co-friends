/*
This defines a function called hashPassword that takes in a parameter, a password. btoa(password) converts the password into a Base64 encoded string. It’s a simple way to "obscure" the password (not real encryption or secure hashing). Used so we can compare it to the stored password (which was also saved in hashed form during registration).
function hashPassword(password) {
  // Simple hash simulation (not secure for real apps)
  return btoa(password);
}
*/

// Replace this in login.js
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}


/* This defines a function named showPopup.
  It accepts two parameters:
  message: the text you want to display inside the popup.
  isSuccess = true: a default parameter. If you don’t pass isSuccess, it assumes the popup is a success message. You can set it to false for error messages.
*/
function showPopup(message, isSuccess = true) { // message is passed when I call this function

   // This line gets the HTML element with the ID loginPopup (which I added in the HTML). It saves it in the variable popup so we can modify it.
  const popup = document.getElementById("loginPopup");

   // This sets the text inside the popup <div id="loginPopup"> to the message passed to the function (like “Login successful!” or “Invalid password”).
  popup.textContent = message;

  /*This line sets the background color of the popup depending on the isSuccess value: If isSuccess is true, use a light green #e0fce0 (success). If false, use light red #ffe0e0 (error). This uses a ternary operator, a shorthand for if-else.
  */
  popup.style.backgroundColor = isSuccess ? "#e0fce0" : "#ffe0e0";

   // This sets the text color: Greenish text for success. Reddish text for error.
  popup.style.color = isSuccess ? "#0a662a" : "#aa0000";

  // This makes the popup visible by changing it from display: none (which hides it by default) to block.
  popup.style.display = "block";

  // This ensures the popup is fully visible (not transparent).
  popup.style.opacity = "1";

/*
  This uses setTimeout to create a delay of 1800 milliseconds (1.8 seconds).
  After that time, it fades the popup out by setting its opacity to 0.
  You can also animate the fade using transition in CSS (which you already did in your .popup-message class).
*/

  setTimeout(() => {
    popup.style.opacity = "0";
  }, 1800);
}


// This finds the <form> on the page and adds an event listener. It listens for the submit event (when the user clicks the "Log In" button). e = event
document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault(); // This stops the form from reloading the page (which is default behavior). We want to control what happens next using JavaScript

  // These two lines get the values the user typed into the email and password input fields.
  const email = document.querySelector('input[type="email"]').value;
  const password = document.querySelector('input[type="password"]').value;


  // This retrieves the saved user object from localStorage. using the key 'registeredUser' Since it was saved as a string, we use JSON.parse() to convert it back to an object. and saves it in storedUser with this line, I am saying "Give me the object I saved under registeredUser, and parse it back into a usable object.”
  const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

  // If storedUser is null or not found, it means no one has registered yet. Show a popup and stop the login process with return.
  if (!storedUser) {
    showPopup("Account not found. Please click Sign up to register first.", false);
    return;
  }

  // This reads the value typed by the user into the login form. The emailInput variable is a temporary variable that stores what the user typed.
  const emailInput = document.getElementById("email").value;
  const passwordInput = document.getElementById("password").value;

  // This takes the password the user typed in and hashes it using the same method we used when saving it.
  const hashedInputPassword = await hashPassword(passwordInput);

  /*This checks:
    1. If the email matches the saved user’s email.
    2. And if the hashed password matches the saved password.
  */
  // the below line is saying “Check if the email the user typed matches the stored email, and the hashed password matches the stored hashed password.”
  if (emailInput === storedUser.email && hashedInputPassword === storedUser.password) {
    // Login successful
    showPopup("Login successful!", true); // "Login successful!" is passed into the message var when I call showPopup() true is passed into isSuccess 

      // If both match, it means login is successful. We redirect the user to dashboard.html.
     setTimeout(() => {
      window.location.href = "dashboard-user.html";
    }, 2000);
  } else {
    showPopup("Invalid email or password.", false);// If the credentials don’t match, show an error alert.
  }
});
