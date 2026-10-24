import { useSyncExternalStore } from 'react';

import {
  fetchBusiness,
  fetchBusinessSummary,
  type Business,
  type BusinessSummary,
} from '../api/business-api';

type CurrentBusiness = { business: Business | null; summary: BusinessSummary | null };

const empty: CurrentBusiness = { business: null, summary: null };
let current = empty;
const listeners = new Set<() => void>();

function setCurrent(next: CurrentBusiness) {
  current = next;
  listeners.forEach((listener) => listener());
}

export async function loadCurrentBusiness(businessId: string | null) {
  if (!businessId) {
    setCurrent(empty);
    return;
  }
  const [business, summary] = await Promise.all([
    fetchBusiness(businessId),
    fetchBusinessSummary(businessId),
  ]);
  setCurrent({ business, summary });
}

export function replaceCurrentBusiness(business: Business) {
  setCurrent({ ...current, business });
}

export function resetCurrentBusiness() {
  setCurrent(empty);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCurrentBusiness() {
  return useSyncExternalStore(subscribe, () => current.business);
}

export function useBusinessSummary() {
  return useSyncExternalStore(subscribe, () => current.summary);
}
