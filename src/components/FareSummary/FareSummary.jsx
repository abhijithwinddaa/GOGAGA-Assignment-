import './FareSummary.css'

function FareSummary() {
    return (
        <div className="fare-summary">
            <div className="fare-section departure">
                <div className="fare-header">
                    <span className="fare-label">Departure</span>
                    <span className="fare-airline">· Air India</span>
                </div>
                <div className="fare-times">
                    <span className="time">11:30</span>
                    <span className="arrow">→</span>
                    <span className="time">18:55</span>
                </div>
                <div className="fare-amount">₹105,300.00</div>
            </div>

            <div className="fare-section return">
                <div className="fare-header">
                    <span className="fare-label">Return</span>
                    <span className="fare-airline">· Air India</span>
                </div>
                <div className="fare-times">
                    <span className="time">00:50</span>
                    <span className="arrow">→</span>
                    <span className="time">01:55</span>
                </div>
                <div className="fare-amount">₹105,300.00</div>
            </div>

            <div className="fare-total">
                <div className="total-label">for 2 adult, 2 children</div>
                <div className="total-amount">
                    <span className="total-text">Total Round fare</span>
                    <span className="total-value">₹210,600.00</span>
                </div>
            </div>
        </div>
    )
}

export default FareSummary
