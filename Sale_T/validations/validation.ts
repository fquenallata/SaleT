export const validateEmail = (email: string): string | null => {
  if (!email.trim()) return null;

  const emailRegex =
    /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

  if (!emailRegex.test(email.trim())) {
    return "El formato del email no es válido.";
  }

  return null;
};

export const validateSignUpPassword = (password: string): string | null => {
  if (!password) return null;

  if (password.length < 8) {
    return "La contraseña debe tener al menos 8 caracteres.";
  }

  return null;
};
