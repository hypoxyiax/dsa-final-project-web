import { useState } from 'react';
import type { FieldErrors } from '../types';

/**
 * Decides which errors are visible: a field shows its error after it is left (blur)
 * or after Continue is pressed with problems on the step.
 */
export function useStepErrors<T>(errors: FieldErrors<T>) {
  const [touched, setTouched] = useState<ReadonlySet<keyof T>>(() => new Set());
  const [submitted, setSubmitted] = useState(false);

  const visibleError = (field: keyof T): string | undefined =>
    submitted || touched.has(field) ? errors[field] : undefined;

  const touch = (field: keyof T) =>
    setTouched((previous) => (previous.has(field) ? previous : new Set(previous).add(field)));

  /** Returns true when the step is valid; otherwise reveals every error. */
  const attemptContinue = () => {
    setSubmitted(true);
    return Object.keys(errors).length === 0;
  };

  return { visibleError, touch, attemptContinue };
}
