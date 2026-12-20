/** A labelled input. Extra props go to the <input>. */
export default function Field({ id, label, className, ...inputProps }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input type="text" className="form-control" id={id} {...inputProps} />
    </div>
  );
}
