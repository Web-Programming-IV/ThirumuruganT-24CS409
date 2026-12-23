const EMAIL = /^\S+@\S+\.\S+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email';
  if (!password) errors.password = 'Password is required';
  return errors;
}

export function validateRegister({ name, email, password }) {
  const errors = validateLogin({ email, password });
  if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (password.length < 8) errors.password = 'Password must be at least 8 characters';
  return errors;
}

export function validateRate({ store, pricePerGram, makingChargePercent }) {
  const errors = {};
  if (!store) errors.store = 'Choose a store';
  if (!(Number(pricePerGram) >= 1)) errors.pricePerGram = 'Price must be a positive number';
  const making = Number(makingChargePercent);
  if (makingChargePercent === '' || !(making >= 0 && making <= 40)) errors.makingChargePercent = 'Making charge must be 0 to 40%';
  return errors;
}
