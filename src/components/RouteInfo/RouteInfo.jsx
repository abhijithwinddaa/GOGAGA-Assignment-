import './RouteInfo.css'

function RouteInfo() {
    return (
        <div className="route-info">
            <div className="route-section">
                <div className="route-label">From</div>
                <div className="route-value">Rajiv Gandhi International Airport (HYD), Hyderabad, India</div>
            </div>

            <div className="route-section">
                <div className="route-label">Departure Date</div>
                <div className="route-value">Tue, Mar 12, 2025</div>
            </div>

            <div className="route-divider">
                <span className="divider-icon">✈️</span>
            </div>

            <div className="route-section">
                <div className="route-label">To</div>
                <div className="route-value">Mopa Airport India (GOX), Goa, India</div>
            </div>

            <div className="route-section">
                <div className="route-label">Return Date</div>
                <div className="route-value">Sun, Mar 17, 2025</div>
            </div>
        </div>
    )
}

export default RouteInfo
