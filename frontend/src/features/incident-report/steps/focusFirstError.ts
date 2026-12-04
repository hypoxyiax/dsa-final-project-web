import type { FieldErrors } from '../types';

/** Moves focus to the first field (in screen order) that has an error. */
export function focusFirstError<T>(order: readonly (keyof T)[], errors: FieldErrors<T>, idFor: (field: keyof T) => string) {
  const first = order.find((field) => errors[field] !== undefined);
  if (first !== undefined) document.getElementById(idFor(first))?.focus();
}
