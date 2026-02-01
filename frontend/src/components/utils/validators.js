export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8 && 
         /[a-z]/.test(password) && 
         /[A-Z]/.test(password) && 
         /\d/.test(password);
};

export const validateUsername = (username) => {
  return username.length >= 3 && username.length <= 50 && /^[a-zA-Z0-9]+$/.test(username);
};

export const validateDeadline = (deadline) => {
  if (!deadline) return true;
  return new Date(deadline) >= new Date();
};