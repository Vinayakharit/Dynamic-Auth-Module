import { 
  validateEmail, 
  validatePassword, 
  validatePasswordMatch, 
  calculatePasswordStrength 
} from './validator.js';

import {
  setFieldValid,
  setFieldInvalid,
  clearFieldState,
  setFieldActive,
  updatePasswordStrengthUI,
  toggleSubmitButton,
  showLoadingState,
  showSuccessState
} from './ui.js';

// Debounce utility function
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Form state
const state = {
  email: { value: '', isValid: false },
  password: { value: '', isValid: false },
  confirm: { value: '', isValid: false }
};

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('auth-form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmInput = document.getElementById('confirm-password');

  // Validate form overall state
  const checkFormValidity = () => {
    const isFormValid = state.email.isValid && state.password.isValid && state.confirm.isValid;
    toggleSubmitButton(isFormValid);
  };

  // Handlers
  const handleEmailInput = debounce((e) => {
    const value = e.target.value.trim();
    state.email.value = value;
    
    if (value.length === 0) {
      clearFieldState('email');
      state.email.isValid = false;
    } else {
      const result = validateEmail(value);
      state.email.isValid = result.isValid;
      
      if (result.isValid) {
        setFieldValid('email');
      } else {
        setFieldInvalid('email', result.message);
      }
    }
    checkFormValidity();
  }, 80);

  const handlePasswordInput = debounce((e) => {
    const value = e.target.value;
    state.password.value = value;
    
    if (value.length === 0) {
      clearFieldState('password');
      updatePasswordStrengthUI(calculatePasswordStrength(''));
      state.password.isValid = false;
    } else {
      setFieldActive('password');
      
      // Check strength
      const strength = calculatePasswordStrength(value);
      updatePasswordStrengthUI(strength);
      
      // Validate policy
      const result = validatePassword(value);
      state.password.isValid = result.isValid;
      
      if (result.isValid) {
        setFieldValid('password');
      } else {
        setFieldInvalid('password', result.message);
      }
    }
    
    // Re-validate confirm password if it has a value
    if (state.confirm.value.length > 0) {
      validateConfirmPassword(state.confirm.value);
    }
    
    checkFormValidity();
  }, 50);

  const handleConfirmInput = debounce((e) => {
    const value = e.target.value;
    validateConfirmPassword(value);
  }, 50);
  
  const validateConfirmPassword = (value) => {
    state.confirm.value = value;
    
    if (value.length === 0) {
      clearFieldState('confirm');
      state.confirm.isValid = false;
    } else {
      const result = validatePasswordMatch(state.password.value, value);
      state.confirm.isValid = result.isValid;
      
      if (result.isValid) {
        setFieldValid('confirm');
      } else {
        setFieldInvalid('confirm', result.message);
      }
    }
    checkFormValidity();
  };

  // Attach event listeners
  emailInput.addEventListener('input', handleEmailInput);
  passwordInput.addEventListener('input', handlePasswordInput);
  confirmInput.addEventListener('input', handleConfirmInput);

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (state.email.isValid && state.password.isValid && state.confirm.isValid) {
      showLoadingState();
      
      // Simulate API call delay
      setTimeout(() => {
        showSuccessState();
      }, 500);
    }
  });
});
