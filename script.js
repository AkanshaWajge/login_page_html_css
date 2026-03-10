document.addEventListener("DOMContentLoaded", function() {
    const signupForm = document.getElementById("signupForm");
    console.log("signupForm:", signupForm);
// Fade-in effect
    signupForm.style.opacity = 0;

    setTimeout(function() {
       signupForm.style.transition = "opacity 1s ease-in-out";
       signupForm.style.opacity = 1;
    }, 500);

// Form validation
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const errorMessage = document.getElementById("errorMessage");

    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();
        errorMessage.textContent = "";

        if (nameInput.value.trim() === "") {
            errorMessage.textContent = "Please enter your name.";
            return;
        }

        if (emailInput.value.trim() === "") {
            errorMessage.textContent = "Please enter your email.";
            return;
        }

        if (messageInput.value.trim() === "") {
            errorMessage.textContent = "Please enter your message.";
            return;
        }

        // If all fields are valid, you can proceed with signupForm submission (e.g., send data to server)
        alert("signupForm submitted successfully!");
        signupForm.reset();
    });
});