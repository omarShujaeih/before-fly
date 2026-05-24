import { useNavigate } from 'react-router-dom'

import { useWishlist } from '../../context/WishlistContext'

function WishlistChips() {
  const { wishlist, removeCountry, setSelectedCountry } = useWishlist()
  const navigate = useNavigate()

  if (wishlist.length === 0) {
    return (
      <div className="empty-state">
        <span>No saved destinations yet.</span>
      </div>
    )
  }

  return (
    <div className="wishlist-chips" aria-label="Saved destinations">
      {wishlist.map((country) => (
        <div className="destination-chip" key={country.code}>
          <button
            type="button"
            onClick={() => {
              setSelectedCountry(country)
              navigate(`/destinations/${country.code}`)
            }}
          >
            <img src={country.flag} alt="" />
            <span>{country.commonName}</span>
          </button>
          <button
            className="chip-remove"
            type="button"
            aria-label={`Remove ${country.commonName}`}
            onClick={() => removeCountry(country.code)}
          >
            x
          </button>
        </div>
      ))}
    </div>
  )
}

export default WishlistChips
