import './Header.css'

function Header() {
    return (
        <header className="header">
            <div className="header-spacer"></div>
            <div className="header-actions">
                <div className="header-icons">
                    <button className="header-icon-btn">
                        <span>📅</span>
                    </button>
                    <button className="header-icon-btn notification">
                        <span>🔔</span>
                        <span className="notification-badge">929</span>
                    </button>
                    <button className="header-icon-btn notification">
                        <span>💬</span>
                        <span className="notification-badge green">4</span>
                    </button>
                    <button className="header-icon-btn notification">
                        <span>⚠️</span>
                        <span className="notification-badge red">13</span>
                    </button>
                </div>
                <div className="header-user">
                    <div className="user-avatar">
                        <img
                            src="https://ui-avatars.com/api/?name=Girish+Kumar&background=6366f1&color=fff&size=36"
                            alt="User avatar"
                        />
                    </div>
                    <div className="user-info">
                        <span className="user-name">Girish Kumar</span>
                        <span className="user-chevron">▼</span>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
