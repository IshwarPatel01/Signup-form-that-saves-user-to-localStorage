// 1. Define the signup interface HTML template
const signupTemplate = `
  <div style="max-width: 300px; padding: 20px; border: 1px solid #ccc; font-family: sans-serif;">
    <h3>Create Account</h3>
    
    <div style="margin-bottom: 10px;">
      <input type="text" id="signupUser" placeholder="Choose Username" style="width: 100%; padding: 5px;">
    </div>
    
    <div style="margin-bottom: 15px;">
      <input type="password" id="signupPass" placeholder="Choose Password" style="width: 100%; padding: 5px;">
    </div>
    
    <button id="signupBtn" style="width: 100%; padding: 8px; cursor: pointer;">Sign Up</button>
    
    <p id="signupMessage" style="margin-top: 10px; font-size: 14px; display: none;"></p>
  </div>
`;

// 2. Render the layout string into your empty wrapper
document.getElementById("signup-app").innerHTML = signupTemplate;

// 3. Handle the form submission logic
document.getElementById("signupBtn").addEventListener("click", function() {
  
  // Grab input field entries
  const username = document.getElementById("signupUser").value.trim();
  const password = document.getElementById("signupPass").value.trim();
  const messageEl = document.getElementById("signupMessage");

  // Basic Validation: Don't allow empty fields
  if (username === "" || password === "") {
    messageEl.textContent = "Please fill in all fields.";
    messageEl.style.color = "red";
    messageEl.style.display = "block";
    return;
  }

  // Create a user record object
  const userRecord = {
    username: username,
    password: password
  };

  // Convert the object to a string text and save it to localStorage
  localStorage.setItem("savedUser", JSON.stringify(userRecord));

  // Show a success message to the user
  messageEl.textContent = "Signup successful! Saved to LocalStorage.";
  messageEl.style.color = "green";
  messageEl.style.display = "block";

  // Reset text inputs for safety
  document.getElementById("signupUser").value = "";
  document.getElementById("signupPass").value = "";
});
