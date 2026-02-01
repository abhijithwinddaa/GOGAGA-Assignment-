import FlightCard from './FlightCard/FlightCard'
import './FlightList.css'

const flightsData = [
    {
        id: 1,
        airline: 'Air India Express',
        airlineClass: 'air-india',
        airlineIcon: '✈️',
        flightCode: 'IX 2879 TC',
        departureTime: '12:05',
        departureAirport: 'HYD',
        arrivalTime: '13:30',
        arrivalAirport: 'GOI',
        duration: '01h 25m',
        stops: 'Non-stop',
        originalFare: '13,300.00',
        discountedFare: '13,300.00',
        totalFare: '29,144.00',
        saleBadge: 'SALE',
        dynamicBadge: 'Dynamic',
        selected: true
    },
    {
        id: 2,
        airline: 'Air India',
        airlineClass: 'air-india',
        airlineIcon: '✈️',
        flightCode: 'IX 2879 TC',
        departureTime: '11:30',
        departureAirport: 'HYD',
        arrivalTime: '18:55',
        arrivalAirport: 'GOX',
        duration: '07h 25m',
        stops: '1 stop via BOM + Delhi all',
        originalFare: '13,300.00',
        discountedFare: '105,300.00',
        saleBadge: 'SME',
        sealBadge: 'DEAL'
    },
    {
        id: 3,
        airline: 'Indigo',
        airlineClass: 'indigo',
        airlineIcon: '🛫',
        flightCode: '6E 428 SM | 6E 6964 SM',
        departureTime: '20:50',
        departureAirport: 'HYD',
        arrivalTime: '06:20',
        arrivalAirport: 'GOI',
        duration: '09h 30m +1D',
        stops: '1 stop via MAA Departure: 4hr',
        originalFare: '13,300.00',
        discountedFare: '13,300.00',
        saleBadge: 'SME',
        sealBadge: 'DEAL'
    },
    {
        id: 4,
        airline: 'Star Air',
        airlineClass: 'star-air',
        airlineIcon: '⭐',
        flightCode: 'S5 212 TQ2 | S5 210 TQ2',
        departureTime: '09:50',
        departureAirport: 'HYD',
        arrivalTime: '17:55',
        arrivalAirport: 'GOX',
        duration: '08h 05m',
        stops: '1 stop Layoff',
        originalFare: '13,300.00',
        discountedFare: '13,300.00',
        saleBadge: 'Regular',
        sealBadge: 'DEAL',
        dynamicBadge: 'Comfort'
    },
    {
        id: 5,
        airline: 'Star Air',
        airlineClass: 'star-air',
        airlineIcon: '⭐',
        flightCode: 'S5 212 TQ2 | S5 210 TQ2',
        departureTime: '09:50',
        departureAirport: 'HYD',
        arrivalTime: '17:55',
        arrivalAirport: 'GOX',
        duration: '08h 05m',
        stops: '1 stop Layoff',
        originalFare: '13,300.00',
        discountedFare: '13,300.00'
    }
]

const returnFlightsData = [
    {
        id: 1,
        airline: 'Air India Express',
        airlineClass: 'air-india',
        airlineIcon: '✈️',
        flightCode: 'IX 2879 TC',
        departureTime: '12:05',
        departureAirport: 'HYD',
        arrivalTime: '13:30',
        arrivalAirport: 'GOI',
        duration: '01h 25m',
        stops: 'Non-stop',
        originalFare: '13,300.00',
        discountedFare: '13,300.00',
        totalFare: '29,144.00',
        saleBadge: 'SALE',
        dynamicBadge: 'Dynamic',
        selected: true
    },
    {
        id: 2,
        airline: 'Air India',
        airlineClass: 'air-india',
        airlineIcon: '✈️',
        flightCode: 'IX 2879 TC',
        departureTime: '13:15',
        departureAirport: 'HYD',
        arrivalTime: '06:15',
        arrivalAirport: 'GOX',
        duration: '04h 30m +1D',
        stops: '1 stop via BOM + Delhi all',
        originalFare: '13,300.00',
        discountedFare: '105,300.00',
        saleBadge: 'SME',
        sealBadge: 'DEAL'
    },
    {
        id: 3,
        airline: 'Indigo',
        airlineClass: 'indigo',
        airlineIcon: '🛫',
        flightCode: '6E 428 SM | 6E 6964 SM',
        departureTime: '20:50',
        departureAirport: 'HYD',
        arrivalTime: '06:20',
        arrivalAirport: 'GOI',
        duration: '09h 30m +1D',
        stops: '1 stop via MAA Departure: 4hr',
        originalFare: '13,300.00',
        discountedFare: '13,300.00',
        saleBadge: 'SME',
        sealBadge: 'DEAL'
    },
    {
        id: 4,
        airline: 'Star Air',
        airlineClass: 'star-air',
        airlineIcon: '⭐',
        flightCode: 'S5 212 TQ2 | S5 210 TQ2',
        departureTime: '09:50',
        departureAirport: 'HYD',
        arrivalTime: '17:55',
        arrivalAirport: 'GOX',
        duration: '08h 05m',
        stops: '1 stop Layoff',
        originalFare: '13,300.00',
        discountedFare: '13,300.00',
        saleBadge: 'Regular',
        sealBadge: 'DEAL',
        dynamicBadge: 'Comfort'
    },
    {
        id: 5,
        airline: 'Star Air',
        airlineClass: 'star-air',
        airlineIcon: '⭐',
        flightCode: 'S5 212 TQ2 | S5 210 TQ2',
        departureTime: '09:50',
        departureAirport: 'HYD',
        arrivalTime: '17:55',
        arrivalAirport: 'GOX',
        duration: '08h 05m',
        stops: '1 stop Layoff',
        originalFare: '13,300.00',
        discountedFare: '13,300.00'
    }
]

function FlightList() {
    return (
        <div className="flight-list-container">
            <div className="flight-column">
                <div className="column-header">
                    <span className="column-title">Outbound: Hyderabad(HYD)</span>
                    <div className="column-labels">
                        <span>Departure</span>
                        <span>Duration</span>
                        <span>Arrival</span>
                    </div>
                </div>
                <div className="flight-cards">
                    {flightsData.map(flight => (
                        <FlightCard key={flight.id} flight={flight} type="outbound" />
                    ))}
                </div>
            </div>

            <div className="flight-column">
                <div className="column-header">
                    <span className="column-title">Outbound: Hyderabad(HYD)</span>
                    <div className="column-labels">
                        <span>Departure</span>
                        <span>Duration</span>
                        <span>Arrival</span>
                    </div>
                </div>
                <div className="flight-cards">
                    {returnFlightsData.map(flight => (
                        <FlightCard key={flight.id} flight={flight} type="return" />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FlightList
