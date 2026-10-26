import { useState } from 'react';

import { useApiQuery } from '@/shared/api';

import { fetchPreferences, updatePreferences, type Preferences } from '../api/access-api';

export function useNotificationPreferences() {
  const stored = useApiQuery(fetchPreferences, 'preferences');
  const [hideDetails, setHideDetails] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const current = hideDetails ?? stored.data?.hideDetails ?? false;
  const changed = !!stored.data && current !== stored.data.hideDetails;

  // Devuelve true solo si el servidor confirmó el cambio.
  const save = async () => {
    if (!stored.data || saving) return false;
    setSaving(true);
    setFailed(false);
    try {
      const next: Preferences = { ...stored.data, hideDetails: current };
      await updatePreferences(next);
      return true;
    } catch {
      setFailed(true);
      return false;
    } finally {
      setSaving(false);
    }
  };

  return {
    loaded: !!stored.data,
    hideDetails: current,
    setHideDetails,
    changed,
    saving,
    failed,
    dismissFailure: () => setFailed(false),
    save,
  };
}
