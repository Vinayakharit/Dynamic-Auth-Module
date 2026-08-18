/**
 * Validates an email address using a regular expression.
 * @param {string} email
 * @returns {object} { isValid: boolean, message: string }
 */
export function validateEmail(email) {
  if (!email) {
    return { isValid: false, message: 'Email is required' };
  }
  
  // Standard email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'Please enter a valid email address' };
  }
  
  return { isValid: true, message: '' };
}

/**
 * Validates a password against strict policy rules.
 * @param {string} password 
 * @returns {object} { isValid: boolean, message: string }
 */
export function validatePassword(password) {
  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }
  
  if (password.length < 8) {
    return { isValid: false, message: 'Needs at least 8 characters' };
  }
  
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Needs 1 uppercase letter' };
  }
  
  if (!/[a-z]/.test(password)) {
    return { isValid: false, message: 'Needs 1 lowercase letter' };
  }
  
  if (!/[0-9]/.test(password)) {
    return { isValid: false, message: 'Needs 1 number' };
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return { isValid: false, message: 'Needs 1 special character' };
  }
  
  return { isValid: true, message: '' };
}

/**
 * Validates if the confirm password matches the password.
 * @param {string} password 
 * @param {string} confirmPassword 
 * @returns {object} { isValid: boolean, message: string }
 */
export function validatePasswordMatch(password, confirmPassword) {
  if (!confirmPassword) {
    return { isValid: false, message: 'Please confirm your password' };
  }
  
  if (password !== confirmPassword) {
    return { isValid: false, message: 'Passwords do not match' };
  }
  
  return { isValid: true, message: '' };
}

/**
 * Calculates the strength of a password.
 * @param {string} password 
 * @returns {object} { score: number (0-4), label: string, color: string }
 */
export function calculatePasswordStrength(password) {
  let score = 0;
  
  if (!password) {
    return { score: 0, label: '', color: 'transparent', width: '0%' };
  }
  
  if (password.length > 7) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;
  
  switch (score) {
    case 0:
    case 1:
      return { score, label: 'Weak', color: '#ef4444', width: '25%' };
    case 2:
      return { score, label: 'Fair', color: '#f59e0b', width: '50%' };
    case 3:
      return { score, label: 'Good', color: '#3b82f6', width: '75%' };
    case 4:
      return { score, label: 'Strong', color: '#10b981', width: '100%' };
    default:
      return { score: 0, label: '', color: 'transparent', width: '0%' };
  }
}
