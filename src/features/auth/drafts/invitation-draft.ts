// Prueba de invitación validada (vence en 30 min). Solo en memoria: no viaja en la URL ni se guarda.
let invitationToken: string | null = null;

export function keepInvitationToken(token: string) {
  invitationToken = token;
}

export function validatedInvitationToken() {
  return invitationToken;
}

export function discardInvitationToken() {
  invitationToken = null;
}
