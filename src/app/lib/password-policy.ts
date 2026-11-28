// سياسة الباسورد لازم تطابق إعدادات الباك (ASP.NET Identity):
// 8 حروف على الأقل + حرف كبير + حرف صغير + رقم + رمز خاص.
export const PASSWORD_MIN_LENGTH = 8;

export function getPasswordError(password: string): string {
  if (!password) return "Password is required";
  if (password.length < PASSWORD_MIN_LENGTH) return `Must be at least ${PASSWORD_MIN_LENGTH} characters`;
  if (!/[a-z]/.test(password)) return "Must include a lowercase letter";
  if (!/[A-Z]/.test(password)) return "Must include an uppercase letter";
  if (!/[0-9]/.test(password)) return "Must include a number";
  if (!/[^A-Za-z0-9]/.test(password)) return "Must include a symbol (e.g. @ # $ !)";
  return "";
}

export function isPasswordValid(password: string): boolean {
  return getPasswordError(password) === "";
}
