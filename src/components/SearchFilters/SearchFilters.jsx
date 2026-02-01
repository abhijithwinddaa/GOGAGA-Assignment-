import { useState } from 'react'
import './SearchFilters.css'

function SearchFilters() {
    const [hotelStandard, setHotelStandard] = useState([3, 4, 5])
    const [addLunch, setAddLunch] = useState(true)
    const [addDinner, setAddDinner] = useState(false)

    const toggleHotelStar = (star) => {
        if (hotelStandard.includes(star)) {
            setHotelStandard(hotelStandard.filter(s => s !== star))
        } else {
            setHotelStandard([...hotelStandard, star].sort())
        }
    }

    return (
        <div className="search-filters">
            <div className="filter-row">
                <div className="filter-group destination">
                    <label className="filter-label">Destination</label>
                    <div className="filter-input">
                        <input type="text" placeholder="City" />
                        <span className="input-icon">▼</span>
                    </div>
                </div>

                <div className="filter-group date">
                    <label className="filter-label">Trip start date</label>
                    <div className="filter-input">
                        <input type="text" value="Tue, Mar 12" readOnly />
                        <span className="input-icon">📅</span>
                    </div>
                </div>

                <div className="filter-group passengers">
                    <label className="filter-label">No of Passengers</label>
                    <div className="filter-input">
                        <input type="text" value="2 Adults, 2 Children" readOnly />
                        <span className="input-icon">▼</span>
                    </div>
                </div>

                <button className="search-btn">
                    <span className="search-icon">🔍</span>
                </button>
            </div>

            <div className="filter-row secondary">
                <div className="hotel-standard">
                    <span className="hotel-label">Hotel Standard</span>
                    <div className="star-buttons">
                        {[3, 4, 5].map(star => (
                            <button
                                key={star}
                                className={`star-btn ${hotelStandard.includes(star) ? 'active' : ''}`}
                                onClick={() => toggleHotelStar(star)}
                            >
                                {star}★
                            </button>
                        ))}
                    </div>
                </div>

                <div className="addons">
                    <label className="addon-checkbox">
                        <input
                            type="checkbox"
                            checked={addLunch}
                            onChange={() => setAddLunch(!addLunch)}
                        />
                        <span>Add Lunch</span>
                    </label>
                    <label className="addon-checkbox">
                        <input
                            type="checkbox"
                            checked={addDinner}
                            onChange={() => setAddDinner(!addDinner)}
                        />
                        <span>Add Dinner</span>
                    </label>
                </div>
            </div>
        </div>
    )
}

export default SearchFilters
