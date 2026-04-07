export default function Sidebar({ brand, subtitle, items, activeItem, onNavigate, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-branding">
        <p className="sidebar-brand">{brand}</p>
        <span>{subtitle}</span>
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`sidebar-link ${activeItem === item.key ? "is-active" : ""}`}
            onClick={() => {
              if (item.key === "logout") {
                onLogout?.();
                return;
              }

              onNavigate?.(item.key);
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}