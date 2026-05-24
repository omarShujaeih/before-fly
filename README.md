# 🌍 Before You Fly

A modern travel planning web application that helps users discover destinations, check weather, currencies, local cuisine, and air quality before traveling.

## ✨ Features

- **🔐 User Authentication** - Secure login and registration with Passport.js
- **🌎 Country Search** - Search and explore countries with detailed information
- **📍 Destination Details** - View comprehensive information about travel destinations
- **❤️ Wishlist Management** - Save your favorite destinations
- **🌤️ Weather Information** - Real-time weather data for destinations
- **💰 Currency Conversion** - Live currency exchange rates
- **🍽️ Local Cuisine** - Discover local meals and dishes
- **💨 Air Quality Index** - Check air quality before you travel
- **🎨 Responsive Design** - Beautiful UI with modern components

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **Authentication**: Passport.js
- **Styling**: CSS3
- **Build Tool**: Vite
- **Linting**: ESLint

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/abdallahalqasarwi-pixel/Before-You-Fly.git
   cd Before-You-Fly
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🗂️ Project Structure

```
src/
├── components/          # Reusable React components
│   ├── AppShell/       # Main app layout
│   ├── CountrySearch/  # Country search component
│   ├── ProtectedRoute/ # Route protection
│   └── WishlistChips/  # Wishlist display
├── pages/              # Page components
│   ├── Home/          # Landing page
│   ├── Login/         # Login page
│   ├── Register/      # Registration page
│   ├── Dashboard/     # User dashboard
│   ├── Profile/       # User profile
│   ├── DestinationDetails/ # Destination info
│   └── NotFound/      # 404 page
├── context/           # React context API
│   ├── AuthContext    # Authentication state
│   └── WishlistContext # Wishlist state
├── services/          # API services
│   ├── countriesApi.js
│   ├── weatherService.js
│   ├── currencyService.js
│   ├── mealApiService.js
│   ├── airQualityService.js
│   └── More services...
├── routes/            # Route configuration
├── utils/             # Helper functions
└── App.jsx            # Main app component
```

## 🌐 API Integrations

- **Countries Data**: REST Countries API
- **Weather**: OpenWeatherMap API
- **Currency**: Exchange Rate API
- **Meals**: TheMealDB API
- **Holidays**: Nager.Date API
- **User Data**: GoREST API
- **Air Quality**: Air Quality Index API

## 🔑 Key Pages

- **Home**: Welcome page with navigation
- **Login/Register**: User authentication
- **Dashboard**: Browse and search destinations
- **Destination Details**: Comprehensive info with weather, currency, cuisine, air quality
- **Profile**: User account management
- **Wishlist**: Saved favorite destinations

## 💡 Usage

1. Create an account or login
2. Search for a country/destination
3. View detailed information about the destination
4. Check weather, currency rates, local cuisine, and air quality
5. Add to wishlist for future reference
6. Manage your profile and saved destinations

## 🚀 Development

- Run `npm run dev` for hot module replacement
- Run `npm run lint` to check code quality
- Run `npm run build` to create production build

## 📝 Scripts

```json
{
  "dev": "vite",           // Start dev server
  "build": "vite build",   // Build for production
  "lint": "eslint .",      // Run ESLint
  "preview": "vite preview" // Preview production build
}
```

## 🤝 Contributors

- Abdallah Al Qasarwi
- Othman
- Abdallah Member 1

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Happy Travels! ✈️**
