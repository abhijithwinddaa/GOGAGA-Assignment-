import { useState } from 'react'
import './HolidayTabs.css'

function HolidayTabs() {
    const [activeTab, setActiveTab] = useState('indian')

    return (
        <div className="holiday-tabs">
            <button
                className={`holiday-tab ${activeTab === 'indian' ? 'active' : ''}`}
                onClick={() => setActiveTab('indian')}
            >
                Indian Holidays
            </button>
            <button
                className={`holiday-tab ${activeTab === 'international' ? 'active' : ''}`}
                onClick={() => setActiveTab('international')}
            >
                International Holidays
            </button>
        </div>
    )
}

export default HolidayTabs
