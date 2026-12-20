export default function SummaryRow({ label, className = '', children }) {
  return (
    <div className={`summary-row ${className}`}>
      <span>{label}</span>
      <span>{children}</span>
    </div>
  );
}
