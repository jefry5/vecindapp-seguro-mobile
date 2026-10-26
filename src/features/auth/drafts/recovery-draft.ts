// Correo de la última solicitud de recuperación aceptada. Solo en memoria: no viaja en la URL.
let acceptedRecoveryEmail: string | null = null;

export function keepAcceptedRecoveryEmail(email: string) {
  acceptedRecoveryEmail = email;
}

export function acceptedRecoveryEmailRequest() {
  return acceptedRecoveryEmail;
}
