import { useState } from 'react';

/** Reports whole numbers from 1 to 99; the field may be empty while typing. */
export default function QuantityInput({ value, onChange, label }) {
  const [draft, setDraft] = useState(null);

  function handleChange(event) {
    setDraft(event.target.value);
    const next = Number(event.target.value);
    if (Number.isInteger(next) && next >= 1 && next <= 99) onChange(next);
  }

  return (
    <input
      type="number"
      className="quantity"
      min="1"
      max="99"
      value={draft ?? value}
      onChange={handleChange}
      onBlur={() => setDraft(null)}
      aria-label={label}
    />
  );
}
