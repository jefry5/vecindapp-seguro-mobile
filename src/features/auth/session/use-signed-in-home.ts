import type { Href } from 'expo-router';
import { useState } from 'react';

import { homeHrefFor } from './home-href';
import { useSession, type SessionState } from './session-store';

function homeOf(session: SessionState) {
  return session.status === 'signed-in' ? homeHrefFor(session.account.role) : null;
}

// Inicio del perfil si ya hay sesión: las pantallas previas al acceso no deben reabrirse.
export function useSignedInHome() {
  return homeOf(useSession());
}

// Solo cuenta la sesión con la que se llegó: tras crear la cuenta aquí, la pantalla sigue su flujo.
export function useSignedInHomeAtEntry() {
  const session = useSession();
  const [entryHome, setEntryHome] = useState<Href | null | undefined>(undefined);
  if (entryHome === undefined && session.status !== 'restoring') {
    setEntryHome(homeOf(session));
  }
  return entryHome ?? null;
}
