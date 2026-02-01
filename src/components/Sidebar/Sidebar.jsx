import './Sidebar.css'

const menuItems = [
    { icon: '📊', label: 'Dashboard', active: true },
]

const leadsItems = [
    { icon: '📋', label: 'Leads', badge: '30434' },
    { icon: '📝', label: 'Itineraries' },
    { icon: '⭐', label: 'Google Reviews' },
]

const generalItems = [
    { icon: '🎫', label: 'Vouchers' },
    { icon: '💰', label: 'Accounts' },
    { icon: '📈', label: 'Reports' },
    { icon: '🎧', label: 'Customer Support' },
]

const userControlItems = [
    { icon: '⚙️', label: 'User Settings' },
    { icon: '🔧', label: 'Masters Settings' },
    { icon: '👥', label: 'HRM' },
    { icon: '📦', label: 'Assets Management' },
]

const participantsItems = [
    { icon: '👤', label: 'Itinerary Customers' },
    { icon: '🤝', label: 'Partners' },
    { icon: '🏢', label: 'Suppliers' },
]

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <span className="logo-text">gogaga</span>
                </div>
                <button className="menu-toggle">☰</button>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    <span className="nav-section-title">MENU</span>
                    {menuItems.map((item, index) => (
                        <a
                            key={index}
                            href="#"
                            className={`nav-item ${item.active ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                        </a>
                    ))}
                </div>

                <div className="nav-section">
                    <div className="nav-group">
                        <a href="#" className="nav-item has-submenu">
                            <span className="nav-icon">📋</span>
                            <span className="nav-label">Leads</span>
                            <span className="nav-badge">30434</span>
                            <span className="nav-chevron">›</span>
                        </a>
                        <div className="submenu">
                            {leadsItems.slice(0, 1).map((item, index) => (
                                <a key={index} href="#" className="nav-item submenu-item">
                                    <span className="nav-icon">{item.icon}</span>
                                    <span className="nav-label">{item.label}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {leadsItems.slice(1).map((item, index) => (
                        <a key={index} href="#" className="nav-item">
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                            <span className="nav-chevron">›</span>
                        </a>
                    ))}

                    {generalItems.map((item, index) => (
                        <a key={index} href="#" className="nav-item">
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                            <span className="nav-chevron">›</span>
                        </a>
                    ))}
                </div>

                <div className="nav-section">
                    <span className="nav-section-title">USER CONTROL</span>
                    {userControlItems.map((item, index) => (
                        <a key={index} href="#" className="nav-item">
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                            <span className="nav-chevron">›</span>
                        </a>
                    ))}
                </div>

                <div className="nav-section">
                    <span className="nav-section-title">PARTICIPANTS</span>
                    {participantsItems.map((item, index) => (
                        <a key={index} href="#" className="nav-item">
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                            <span className="nav-chevron">›</span>
                        </a>
                    ))}
                </div>

                <div className="nav-section">
                    <span className="nav-section-title">MISCELLANEOUS</span>
                </div>
            </nav>
        </aside>
    )
}

export default Sidebar
