// This defines a function named hashPassword that takes a password as input/parameter. It is marked async, because it will run asynchronous code (i.e. something that takes time to complete, like hashing).
async function hashPassword(password) {
  
  // We create a TextEncoder object to convert the password string into a format the browser's crypto engine can understand — specifically, a Uint8Array (a type of byte array).
  const encoder = new TextEncoder();

  // This encodes the password into a byte array (e.g. "abc" becomes [97, 98, 99]).
  const data = encoder.encode(password);

  // This line uses the browser’s crypto.subtle API to securely hash the data. 'SHA-256' means we’re using the SHA-256 hashing algorithm (secure and standard). It returns a Promise, which is why we used await and marked the function as async.
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);

   // We convert the hash result (hashBuffer, which is a binary buffer) into an array of numbers.
  const hashArray = Array.from(new Uint8Array(hashBuffer));

  // Each byte is turned into a 2-digit hexadecimal string (base 16). For example, 12 becomes '0c', 255 becomes 'ff', etc.padStart(2, '0') ensures each byte becomes 2 characters. All those parts are then joined into one long hashed string like: 5f4dcc3b5aa765d61d8327deb882cf99
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}


// This defines a function called togglePassword. It's triggered when the user clicks the eye icon next to the password field.

/*
I see it now, togglePassword(fieldId) is a function that takes in a parameter, this function is called in html, and an argument or value is passed inside it, being the actual input id, being password or confirmPassword

function togglePassword(fieldId) {
  // fieldId is the parameter (like a placeholder)
}
This function is ready to receive any input field's ID when it's called.

2. Function call in HTML:
<span onclick="togglePassword('password')">👁️</span>

Here:
You’re calling the function togglePassword()
You’re passing an argument — the actual ID of the field: "password"
That argument replaces the fieldId parameter inside the function when it runs

3. Inside the function:
const passwordInput = document.getElementById(fieldId);
This line uses the value passed in (like 'password' or 'confirmPassword') to find the right input field and apply the show/hide logic.

So, in short:
fieldId is the variable the function uses to refer to any input field’s ID
You choose what to pass in from HTML — that’s what makes the function flexible and reusable
*/
function togglePassword(fieldId) {
  // This finds the password input field by its ID = (password or confirmPassword) and stores it in a variable called passwordInput
  const passwordInput = document.getElementById(fieldId); // fieldId is the ID of the input field

  // This checks the current type of the input:
     // If it's "password", change it to "text" so the user can see what they're typing.
    // If it's "text", switch it back to "password" to hide the characters.
   // The ? and : are part of a ternary operator — a short way of writing if/else.
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";

  // This updates the input field with the new type ("text" or "password") so the show/hide effect works.
  passwordInput.setAttribute("type", type);
}

// This adds an event listener to the form (id="registerForm").
  // It listens for a submit event — when the user clicks "Create Account" or presses enter.
// When the user submits the form (clicks "Create Account" or presses Enter), this function is called. We mark it async so we can use await later when hashing.
document.getElementById("registerForm").addEventListener("submit", async (event) => {

  // This stops the browser from doing its default action, which would be reloading the page or trying to submit the form to a server. This allows you to control what happens instead (e.g., validate fields).
  event.preventDefault(); // Stop form from actually submitting the form and reloading the page


  // the below lines grab the values from the form fields and remove any leading/trailing spaces using .trim().
  const fullname = document.getElementById("fullname").value.trim();
  const phonenumber = document.getElementById("phonenumber").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmpassword = document.getElementById("confirmpassword").value.trim();


   // This checks if any field is empty. If so, it shows a pop-up (alert) telling the user to fill in all fields, and stops further processing using return. (stops the function)
  if (!fullname || !phonenumber || !email || !password || !confirmpassword) {
    alert("Please fill in all fields.");
    return;
  }


  // check if passwords match, if not, give alert and stop function
  if (password !== confirmpassword) {
    alert("Passwords do not match.");
    return;
  }

  // hash passwords before saving them
   const hashedPassword = await hashPassword(password);

   // We create a user object that contains the hashed password, not the original.
     const user = {
    fullname: fullname,
    phonenumber: phonenumber,
    email: email,
    password: hashedPassword,
  };
  
  // We save the whole user object to localStorage, but first convert it to a string using JSON.stringify().
  localStorage.setItem("registeredUser", JSON.stringify(user));

    // show the popup - message
    const popup = document.getElementById("popupMessage");
    popup.style.display = "block";

   // Fade out after 1.8 seconds - message fades
  setTimeout(() => {
    popup.style.opacity = "0";
  }, 1800);

  // Redirect after 2.5 seconds
  setTimeout(() => {
    // Reset form fields
    document.querySelector("form").reset();

    // Redirect to login page
    window.location.href = "login.html";
  }, 2500);


  // Optionally redirect: to login page
   //window.location.href = "login.html";
});

/* there is no code for the button "Create Account", that is because the button is inside the form and it has a type="submit" The button doesn’t need an onclick because it's inside a <form>. When I click the button, it triggers the submit event of the form. 


document.getElementById("registerForm").addEventListener("submit", function(event) {
  ...
});

The above line tells the browser:

"Hey, when someone submits the form with id registerForm, run this function."

So when the button is clicked: "Create Account"

It triggers the form’s submit, type="submit"

The JavaScript intercepts it (using .addEventListener("submit", ...))

Then it runs the code you wrote (e.g., checking fields, showing alert, etc.)
I'm using the submit event on the form
*/
