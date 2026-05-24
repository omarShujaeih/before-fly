import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useWishlist } from '../../context/WishlistContext'
import { searchCountryByName } from '../../services/countriesApi'
import { formatLanguages } from '../../utils/helperMethods'

function CountrySearch() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const { selectedCountry, saveCountry, setSelectedCountry } = useWishlist()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const country = await searchCountryByName(query)
      saveCountry(country)
      setSuccess(`${country.commonName} added to your destinations.`)
    } catch (err) {
      setError(err.message || 'Could not search for that country.')
    } finally {
      setLoading(false)
    }
  }

  function openDestination() {
    if (!selectedCountry?.code) return

    setSelectedCountry(selectedCountry)
    navigate(`/destinations/${selectedCountry.code}`)
  }

  return (
    <section className="search-panel" aria-labelledby="country-search-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Country search</p>
          <h2 id="country-search-title">Explore a destination</h2>
        </div>
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <label htmlFor="country-query">Country name</label>
        <div className="search-control">
          <input
            id="country-query"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Japan, Morocco, France..."
            autoComplete="country-name"
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Explore'}
          </button>
        </div>
      </form>

      {error && <p className="form-message error-text">{error}</p>}
      {success && <p className="form-message success-text">{success}</p>}

      {selectedCountry && (
        <article className="country-preview">
          <div className="preview-flag">
            <img src={selectedCountry.flag} alt={`${selectedCountry.commonName} flag`} />
          </div>
          <div>
            <h3>{selectedCountry.commonName}</h3>
            <p>{selectedCountry.officialName}</p>
            <div className="meta-row">
              <span>{selectedCountry.region}</span>
              <span>{selectedCountry.capital}</span>
              <span>{formatLanguages(selectedCountry.languages)}</span>
            </div>
          </div>
          <button className="primary-button compact" type="button" onClick={openDestination}>
            View live report
          </button>
        </article>
      )}
    </section>
  )
}

export default CountrySearch
