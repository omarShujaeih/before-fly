import { useAuth } from '../../context/AuthContext'
import { useWishlist } from '../../context/WishlistContext'

function Profile() {
  const { user } = useAuth()
  const { wishlist } = useWishlist()

  return (
    <main className="profile-page">
      <section className="profile-card">
        <p className="eyebrow">Profile</p>
        <h1>{user?.name || 'Traveler'}</h1>
        <dl>
          <div>
            <dt>Email</dt>
            <dd>{user?.email || 'N/A'}</dd>
          </div>
          <div>
            <dt>Gender</dt>
            <dd>{user?.gender || 'N/A'}</dd>
          </div>
          <div>
            <dt>Home country</dt>
            <dd>{user?.homeCountry || 'N/A'}</dd>
          </div>
          <div>
            <dt>Saved destinations</dt>
            <dd>{wishlist.length}</dd>
          </div>
        </dl>
      </section>
    </main>
  )
}

export default Profile
