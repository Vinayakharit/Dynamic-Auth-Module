/**
 * Updates a form group to show a valid state.
 * @param {string} fieldId - The ID of the form group element (e.g., 'group-email')
 */
export function setFieldValid(fieldId) {
  const group = document.getElementById(`group-${fieldId}`);
  const helper = document.getElementById(`helper-${fieldId}`);
  
  if (!group || !helper) return;
  
  group.classList.remove('invalid');
  group.classList.add('valid');
  helper.textContent = '';
}

/**
 * Updates a form group to show an invalid state with a message.
 * @param {string} fieldId - The ID of the form group element
 * @param {string} message - The error message to display
 */
export function setFieldInvalid(fieldId, message) {
  const group = document.getElementById(`group-${fieldId}`);
  const helper = document.getElementById(`helper-${fieldId}`);
  
  if (!group || !helper) return;
  
  group.classList.remove('valid');
  group.classList.add('invalid');
  helper.textContent = message;
}

/**
 * Clears the validation state of a form group.
 * @param {string} fieldId - The ID of the form group element
 */
export function clearFieldState(fieldId) {
  const group = document.getElementById(`group-${fieldId}`);
  const helper = document.getElementById(`helper-${fieldId}`);
  
  if (!group || !helper) return;
  
  group.classList.remove('valid', 'invalid', 'active');
  helper.textContent = '';
}

/**
 * Marks a field as active (e.g. to show strength meter).
 * @param {string} fieldId 
 */
export function setFieldActive(fieldId) {
  const group = document.getElementById(`group-${fieldId}`);
  if (group) {
    group.classList.add('active');
  }
}

/**
 * Updates the password strength meter UI.
 * @param {object} strength - The strength object from the validator
 */
export function updatePasswordStrengthUI(strength) {
  const strengthBar = document.getElementById('strength-bar');
  const strengthLabel = document.getElementById('strength-label');
  
  if (!strengthBar || !strengthLabel) return;
  
  strengthBar.style.width = strength.width;
  strengthBar.style.backgroundColor = strength.color;
  
  strengthLabel.textContent = strength.label;
  strengthLabel.style.color = strength.color;
}

/**
 * Enables or disables the submit button.
 * @param {boolean} isValid - Whether all fields are valid
 */
export function toggleSubmitButton(isValid) {
  const submitBtn = document.getElementById('submit-btn');
  if (submitBtn) {
    submitBtn.disabled = !isValid;
  }
}

/**
 * Shows the loading spinner on the submit button.
 */
export function showLoadingState() {
  const submitBtn = document.getElementById('submit-btn');
  if (submitBtn) {
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
  }
}

/**
 * Shows the success state and hides the form fields.
 */
export function showSuccessState() {
  const form = document.getElementById('auth-form');
  if (form) {
    form.classList.add('submitted');
  }
}
