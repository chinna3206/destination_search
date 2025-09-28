// Write your code here
import {useState} from 'react'
import DestinationItem from '../DestinationItem'
import './index.css'

const DestinationSearch = ({destinationsList}) => {
  const [searchInput, setSearchInput] = useState('')

  // Filter destinations based on search input
  const filteredDestinations = destinationsList.filter(destination =>
    destination.name.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="destination-search-container">
      <h1 className="title">Destination Search</h1>
      <div className="search-input-container">
        <input
          type="search"
          placeholder="Search"
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
          className="search-input"
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
          alt="search icon"
          className="search-icon"
        />
      </div>
      <ul className="destinations-list">
        {filteredDestinations.map(destination => (
          <DestinationItem key={destination.id} destination={destination} />
        ))}
      </ul>
    </div>
  )
}

export default DestinationSearch
