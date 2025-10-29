export const validateName = (name) => {
  if (!name.trim()) {
    return 'error_name_required'; 
  }
  if (name.length < 3) {
    return 'error_name_short';
  }
  return '';
};

export const validateEmail = (email) => {
  if (!email.trim()) {
    return 'error_email_required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'error_email_invalid';
  }
  return '';
};
