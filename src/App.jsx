import './App.css'
import Sidebar from './components/Sidebar/Sidebar'
import Header from './components/Header/Header'
import HolidayTabs from './components/HolidayTabs/HolidayTabs'
import PackageTabs from './components/PackageTabs/PackageTabs'
import SearchFilters from './components/SearchFilters/SearchFilters'
import RouteInfo from './components/RouteInfo/RouteInfo'
import FareSummary from './components/FareSummary/FareSummary'
import FlightList from './components/FlightList/FlightList'

function App() {
    return (
        <div className="app-layout">
            <Sidebar />
            <main className="main-content">
                <Header />
                <div className="page-content">
                    <HolidayTabs />
                    <PackageTabs />
                    <SearchFilters />
                    <RouteInfo />
                    <FareSummary />
                    <FlightList />
                </div>
            </main>
        </div>
    )
}

export default App
