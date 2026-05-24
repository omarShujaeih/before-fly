import CountrySearch from '../../components/CountrySearch/CountrySearch'
import WishlistChips from '../../components/WishlistChips/WishlistChips'
import { useAuth } from '../../context/AuthContext'
import { useWishlist } from '../../context/WishlistContext'

function Dashboard() {
  const { user } = useAuth()
  const { wishlist } = useWishlist()

  return (
    <main className="dashboard-page">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Travel dashboard</p>
          <h1>{user?.name ? `Ready, ${user.name.split(' ')[0]}?` : 'Ready before you fly?'}</h1>
          <p>
            Search a country, save it to your wishlist, then open a live report with country,
            weather, air quality, and currency data.
          </p>
        </div>
        <div className="hero-stat">
          <strong>{wishlist.length}</strong>
          <span>Saved destinations</span>
        </div>
      </section>

      <div className="dashboard-grid">
        <CountrySearch />

        <aside className="side-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Wishlist</p>
              <h2>Saved destinations</h2>
            </div>
          </div>
          <WishlistChips />
        </aside>
      </div>
    </main>
  )
}

export default Dashboard
