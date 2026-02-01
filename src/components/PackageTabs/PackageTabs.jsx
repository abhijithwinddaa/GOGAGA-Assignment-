import { useState } from 'react'
import './PackageTabs.css'

function PackageTabs() {
    const [activeTab, setActiveTab] = useState('with-flights')

    return (
        <div className="package-tabs">
            <button
                className={`package-tab ${activeTab === 'with-flights' ? 'active' : ''}`}
                onClick={() => setActiveTab('with-flights')}
            >
                Package with Flights
            </button>
            <button
                className={`package-tab ${activeTab === 'without-flights' ? 'active' : ''}`}
                onClick={() => setActiveTab('without-flights')}
            >
                Package without Flights
            </button>
        </div>
    )
}

export default PackageTabs
