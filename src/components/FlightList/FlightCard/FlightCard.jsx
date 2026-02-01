import './FlightCard.css'

function FlightCard({ flight, type }) {
    return (
        <div className={`flight-card ${flight.selected ? 'selected' : ''}`}>
            <div className="flight-card-header">
                <label className="flight-checkbox">
                    <input type="checkbox" checked={flight.selected || false} readOnly />
                </label>
                <div className="airline-info">
                    <span className={`airline-logo ${flight.airlineClass}`}>
                        {flight.airlineIcon}
                    </span>
                    <div className="airline-details">
                        <span className="airline-name">{flight.airline}</span>
                        <span className="flight-code">{flight.flightCode}</span>
                    </div>
                </div>
                <div className="flight-timing">
                    <div className="departure-time">
                        <span className="time">{flight.departureTime}</span>
                        <span className="airport">{flight.departureAirport}</span>
                    </div>
                    <div className="duration-info">
                        <span className="duration-badge">{flight.duration}</span>
                        <span className="stops">{flight.stops}</span>
                    </div>
                    <div className="arrival-time">
                        <span className="time">{flight.arrivalTime}</span>
                        <span className="airport">{flight.arrivalAirport}</span>
                    </div>
                </div>
            </div>

            <div className="flight-card-body">
                <div className="fare-info">
                    <span className="fare-label">₹</span>
                    <span className="fare-price">{flight.originalFare}</span>
                    {flight.saleBadge && <span className="sale-badge">{flight.saleBadge}</span>}
                    <span className="fare-checkbox">
                        <input type="checkbox" />
                    </span>
                    <span className="fare-label">₹</span>
                    <span className="fare-price">{flight.discountedFare}</span>
                    {flight.sealBadge && <span className="seal-badge">{flight.sealBadge}</span>}
                    {flight.totalFare && (
                        <>
                            <span className="fare-label total">₹</span>
                            <span className="fare-price total">{flight.totalFare}</span>
                            {flight.dynamicBadge && <span className="dynamic-badge">{flight.dynamicBadge}</span>}
                        </>
                    )}
                </div>
                <div className="flight-features">
                    <span className="feature">
                        <span className="feature-icon">🧳</span>
                        Hand Baggage - 7 Kg
                    </span>
                    <span className="feature">
                        <span className="feature-icon">💼</span>
                        Check-In Baggage
                    </span>
                    <span className="feature refundable">
                        <span className="feature-icon">↩️</span>
                        Refundable
                    </span>
                    <button className="rules-btn">Rules</button>
                </div>
            </div>
        </div>
    )
}

export default FlightCard
