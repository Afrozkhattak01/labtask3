import { useState } from 'react';

/** Wraps a form's submit handler and tracks its error and busy state. */
export function useSubmit(send) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setError('');
    setBusy(true);
    try {
      await send(Object.fromEntries(new FormData(form)), form);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return { handleSubmit, error, busy };
}
