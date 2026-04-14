// Firebase Auth Error Handling
export function getAuthErrorMessage(error: any): string {
  const errorCode = error?.code || "";
  
  const errorMessages: Record<string, string> = {
    "auth/invalid-email": "Email inválido",
    "auth/user-not-found": "Usuário não encontrado",
    "auth/wrong-password": "Senha incorreta",
    "auth/email-already-in-use": "Email já está em uso",
    "auth/weak-password": "Senha muito fraca",
    "auth/user-disabled": "Usuário desativado",
    "auth/too-many-requests": "Muitas tentativas. Tente novamente mais tarde",
  };

  return errorMessages[errorCode] || "Erro desconhecido. Tente novamente.";
}

// Class Name Utilities
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

// Validation Utilities
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidPassword(password: string): boolean {
  return password.length >= 6;
}

// Formatting Utilities
export function formatDate(date: any): string {
  if (!date) return "";
  try {
    return new Date(date.seconds * 1000).toLocaleDateString("pt-BR");
  } catch {
    return "";
  }
}

export function getInitials(email: string): string {
  return email?.[0]?.toUpperCase() || "?";
}
