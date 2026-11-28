// Validating input using API to password match the function
function validateField(inputElement) {
    let errorMessage = "";
    const errorspan = document.getElementById(`${inputElement.id}Error`);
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
        } else if (inputElement.validity.patternMismatch) ()

    errorspan.textContent = errorMessage;
}