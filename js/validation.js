function validateSignup() {
    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
  
    // Basic name check
    if (fullName.length < 3) {
      alert("Full name must be at least 3 characters.");
      return false;
    }
  
    // Email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }
  
    // Password strength check
    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return false;
    }
  
    // Confirm password match
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return false;
    }
  
    alert("Signup successful! You can now login.");
    return true;
  }
  
  function validateLogin() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
  
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Enter a valid email address.");
      return false;
    }
  
    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return false;
    }
  
    alert("Login successful! Redirecting to Home...");
    window.location.href = "home.html";
    return false; // Prevent actual form submission
  }
  