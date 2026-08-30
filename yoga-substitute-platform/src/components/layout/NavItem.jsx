export function NavItem({ icon, label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`nav-item ${active ? 'active' : ''}`}
      aria-label={label}
    >
      <div className="nav-icon-wrap">{icon}</div>
      <span>{label}</span>
    </button>
  );
}
