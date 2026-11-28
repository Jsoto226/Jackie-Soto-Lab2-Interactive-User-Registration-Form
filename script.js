const registrationForm = document.getElementById("registrationForm");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const formStatus = document.createElement("p");
formStatus.id = "formStatus";
registrationForm.appendChild(formStatus);

const savedUsername = localStorage.getItem("savedUsername");
console.log("[Page Load] savedUsername from LocalStorage:", savedUsername);

if (savedUsername) {
    usernameInput.value = savedUsername;
    usernameInput.classList.add("valid");
    console.log("[Page Load] Pre-filled username field with:", savedUsername);
}

// Validating input using API to password match the function
function validateField(inputElement) {
    let errorMessage = "";
    const errorSpan = document.getElementById(`${inputElement.id}Error`);
    formStatus.textContent = ""; // Clearing prior submissions messages
    

    // Confirming passwords to match one another
    if (inputElement === confirmPasswordInput) {
        if (confirmPasswordInput.value === "") {
            errorMessage = "Please confirm your password.";
        } else if (confirmPasswordInput.value !== passwordInput.value) {
            errorMessage = "Passwords do not match.";
        }
    } else if (!inputElement.validity.valid) {
        if (inputElement.validity.valueMissing) {
            errorMessage = `${inputElement.name} is required.`;
        } else if (inputElement.validity.tooShort) {
            errorMessage = `${inputElement.name} must be at least ${inputElement.minLength} characters.`;

        } else if (inputElement.validity.typeMismatch) {
            errorMessage = "Please enter a valid email address."; 
        } else if (inputElement.validity.patternMismatch) {
            errorMessage =
            "Password must be at least 8 characters long, including an uppercase letter, a lowercase letter, and a number.";

        }
    }

// Adding error message  for missing capitalized characters
if (errorMessage) {
    errorMessage = errorMessage.charAt(0).toUpperCase() + errorMessage.slice(1);
}

// Adding custom error text to correspond above line if there is an error text
if (errorSpan) {
    errorSpan.textContent = errorMessage;
}

// Inputing toggle class for if error message is empty
const isFieldValid = errorMessage === "";
inputElement.classList.toggle("valid", isFieldValid);

// Adding real time validation state and error output
console.log(`[Real-time validation] ${inputElement.id}:`, { 
    isFieldValid,
    valueMissing: inputElement.validity.valueMissing,
    tooShort: inputElement.validity.tooShort,
    patternMismatch: inputElement.validity.patternMismatch,
    errorMessage
});
return isFieldValid;
}
// Adding real-time event listeners for all registration inputs
const formInputs = [usernameInput, emailInput, passwordInput, confirmPasswordInput];

formInputs.forEach((inputElement) => {
    inputElement.addEventListener("input", () => {
        validateField(inputElement);

        // Confirm password confirmation
        if (inputElement === passwordInput && confirmPasswordInput.value !== "") {
            validateField(confirmPasswordInput);
        }
    })
})

// Implementing localstorage for website

registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    console.log("[submit event] Form submitted; running final validation check...");

    let allFieldsValid = true;
    let firstInvalidField = null;

    formInputs.forEach((inputElement) => {
        const valid = validateField(inputElement);
        if (!valid) {
            allFieldsValid = false;
            if (!firstInvalidField) {
                firstInvalidField = inputElement;
            }
        }
    });

    // Block completion and log warning
    if (!allFieldsValid) {
        console.warn("[submit blocked] Validation failed. First invalid field:", firstInvalidField?.id);
        if (firstInvalidField) {
            firstInvalidField.focus();
        }
        return;
    }

    const savedName = usernameInput.value.trim();
    localStorage.setItem("savedUsername", savedName);
    console.log("[localStorage setItem] Saved username:", savedName);

    formStatus.textContent = `Registration successful! Welcome, ${savedName}.`;
    registrationForm.reset();

    formInputs.forEach((inputElement) => {
        inputElement.classList.remove("valid");
    });
    usernameInput.value = savedName;
    usernameInput.classList.add("valid");

    console.log("[submit complete] Registration succeeded and username persisted.");
}); 