import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { getAirQualityByCoords } from '../../services/airQualityService'
import { fetchHolidays, fetchLocalMeal } from '../../services/contentApi'
import { getCountryByCode } from '../../services/countriesApi'
import { getUsdToCurrency } from '../../services/currencyService'
import { getWeatherByCoords } from '../../services/weatherService'
import {
  formatLanguages,
  formatNumber,
  getAirQualityLabel,
  getAirQualityPercent,
  getCurrencyCode,
  getCurrencyMeta,
  getLatitude,
  getLongitude,
  getWeatherLabel,
} from '../../utils/helperMethods'
import './DestinationDetails.css'

const EMPTY_STATE = {
  loading: true,
  data: null,
  error: null,
}

function DataCard({ title, eyebrow, state, children }) {
  return (
    <article className="data-card">
      <div className="card-label">
        <span>{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {state.loading && <div className="card-loading">Loading...</div>}
      {!state.loading && state.error && <p className="error-text">{state.error}</p>}
      {!state.loading && !state.error && children}
    </article>
  )
}

function DestinationDetails() {
  const { countryCode } = useParams()

  const [countryState, setCountryState] = useState(EMPTY_STATE)
  const [weatherState, setWeatherState] = useState(EMPTY_STATE)
  const [airState, setAirState] = useState(EMPTY_STATE)
  const [currencyState, setCurrencyState] = useState(EMPTY_STATE)
  const [holidaysState, setHolidaysState] = useState(EMPTY_STATE)
  const [mealState, setMealState] = useState(EMPTY_STATE)

  useEffect(() => {
    let ignore = false

    // The report must visibly reset when users jump between saved destinations.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCountryState(EMPTY_STATE)
    setWeatherState(EMPTY_STATE)
    setAirState(EMPTY_STATE)
    setCurrencyState(EMPTY_STATE)
    setHolidaysState(EMPTY_STATE)
    setMealState(EMPTY_STATE)

    getCountryByCode(countryCode)
      .then((country) => {
        if (ignore) return

        setCountryState({ loading: false, data: country, error: null })

        const latitude = getLatitude(country)
        const longitude = getLongitude(country)
        const currencyCode = getCurrencyCode(country)

        Promise.allSettled([
          getWeatherByCoords(latitude, longitude),
          getAirQualityByCoords(latitude, longitude),
          getUsdToCurrency(currencyCode),
          fetchHolidays(country.code),
          fetchLocalMeal(country.commonName),
        ]).then((results) => {
          if (ignore) return

          const [weatherResult, airResult, currencyResult, holidaysResult, mealResult] = results

          setWeatherState(
            weatherResult.status === 'fulfilled'
              ? { loading: false, data: weatherResult.value, error: null }
              : {
                  loading: false,
                  data: null,
                  error: weatherResult.reason?.message || 'No weather data available.',
                },
          )

          setAirState(
            airResult.status === 'fulfilled'
              ? { loading: false, data: airResult.value, error: null }
              : {
                  loading: false,
                  data: null,
                  error: airResult.reason?.message || 'No air quality data available.',
                },
          )

          setCurrencyState(
            currencyResult.status === 'fulfilled'
              ? { loading: false, data: currencyResult.value, error: null }
              : {
                  loading: false,
                  data: null,
                  error: currencyResult.reason?.message || 'No currency data available.',
                },
          )

          setHolidaysState(
            holidaysResult.status === 'fulfilled'
              ? { loading: false, data: holidaysResult.value, error: null }
              : {
                  loading: false,
                  data: null,
                  error: holidaysResult.reason?.message || 'No holidays data available.',
                },
          )

          setMealState(
            mealResult.status === 'fulfilled'
              ? { loading: false, data: mealResult.value, error: null }
              : {
                  loading: false,
                  data: null,
                  error: mealResult.reason?.message || 'No local meal data available.',
                },
          )
        })
      })
      .catch((err) => {
        if (ignore) return
        setCountryState({ loading: false, data: null, error: err.message || 'Could not load country.' })
        setWeatherState({ loading: false, data: null, error: null })
        setAirState({ loading: false, data: null, error: null })
        setCurrencyState({ loading: false, data: null, error: null })
        setHolidaysState({ loading: false, data: null, error: null })
        setMealState({ loading: false, data: null, error: null })
      })

    return () => {
      ignore = true
    }
  }, [countryCode])

  const country = countryState.data
  const currencyCode = getCurrencyCode(country)
  const currencyMeta = getCurrencyMeta(country, currencyCode)
  const airLabel = getAirQualityLabel(airState.data?.pm25)
  const weatherLabel = getWeatherLabel(weatherState.data?.weatherCode)
  const airPercent = getAirQualityPercent(airState.data?.pm25)

  if (countryState.loading) {
    return (
      <main className="destination-page">
        <div className="destination-status">Loading country...</div>
      </main>
    )
  }

  if (countryState.error) {
    return (
      <main className="destination-page">
        <div className="destination-status error-text">{countryState.error}</div>
      </main>
    )
  }

  return (
    <main className="destination-page">
      <Link className="back-link" to="/dashboard">
        Back to dashboard
      </Link>

      <header className="country-header">
        <div className="country-flag">
          {country.flag ? <img src={country.flag} alt={`${country.commonName} flag`} /> : 'Flag'}
        </div>
        <div>
          <p className="eyebrow">Live destination report</p>
          <h1>{country.commonName || 'Unknown country'}</h1>
          <p className="country-subtitle">{country.officialName || 'No official name available'}</p>
        </div>
      </header>

      <section className="country-meta" aria-label="Country facts">
        <span className="meta-pill">Region: {country.region || 'N/A'}</span>
        <span className="meta-pill">Capital: {country.capital || 'N/A'}</span>
        <span className="meta-pill">Population: {formatNumber(country.population)}</span>
        <span className="meta-pill">Area: {formatNumber(country.area, ' km2')}</span>
        <span className="meta-pill">Languages: {formatLanguages(country.languages)}</span>
        <span className="meta-pill">TLD: {country.tld || 'N/A'}</span>
      </section>

      <section className="cards-grid" aria-label="Live data cards">
        <DataCard title="Weather" eyebrow={weatherLabel.icon} state={weatherState}>
          {weatherState.data ? (
            <div className="card-content">
              <div className="metric-line">
                <strong>{weatherState.data.temperature ?? 'N/A'} C</strong>
                <span>{weatherLabel.label}</span>
              </div>
              <dl className="data-list">
                <div>
                  <dt>Wind</dt>
                  <dd>{weatherState.data.windSpeed ?? 'N/A'} km/h</dd>
                </div>
                <div>
                  <dt>High / low</dt>
                  <dd>
                    {weatherState.data.highToday ?? 'N/A'} / {weatherState.data.lowToday ?? 'N/A'} C
                  </dd>
                </div>
                <div>
                  <dt>Rain</dt>
                  <dd>{weatherState.data.precipitation ?? 'N/A'} mm</dd>
                </div>
                <div>
                  <dt>Timezone</dt>
                  <dd>{weatherState.data.timezone || 'N/A'}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <p>No weather data available.</p>
          )}
        </DataCard>

        <DataCard title="Air Quality" eyebrow="PM2.5" state={airState}>
          {airState.data ? (
            <div className="card-content">
              <div className="metric-line">
                <strong>{airState.data.pm25 ?? 'N/A'}</strong>
                <span className={`aq-${airLabel.tone}`}>{airLabel.label}</span>
              </div>
              <div className="aq-meter" aria-label={`PM2.5 level ${airState.data.pm25}`}>
                <span style={{ left: `${airPercent}%` }} />
              </div>
              <dl className="data-list">
                <div>
                  <dt>Unit</dt>
                  <dd>{airState.data.unit || 'ug/m3'}</dd>
                </div>
                <div>
                  <dt>Station</dt>
                  <dd>{airState.data.locationName || 'Nearest station'}</dd>
                </div>
                <div>
                  <dt>Source</dt>
                  <dd>{airState.data.source || 'Air quality API'}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <p>No air quality data available for this location.</p>
          )}
        </DataCard>

        <DataCard title="Currency" eyebrow={currencyCode || 'USD'} state={currencyState}>
          {currencyState.data ? (
            <div className="card-content">
              <div className="currency-symbol">{currencyMeta.symbol || currencyCode || '$'}</div>
              <dl className="data-list">
                <div>
                  <dt>Currency</dt>
                  <dd>{currencyMeta.name}</dd>
                </div>
                <div>
                  <dt>Rate</dt>
                  <dd>
                    1 {currencyState.data.from} = {currencyState.data.rate ?? 'N/A'}{' '}
                    {currencyState.data.to}
                  </dd>
                </div>
                <div>
                  <dt>Source</dt>
                  <dd>{currencyState.data.source || 'Currency API'}</dd>
                </div>
              </dl>
              {currencyState.data.skipped && <p className="muted-text">USD destination: conversion skipped.</p>}
              {currencyState.data.unsupported && (
                <p className="muted-text">This currency is not supported by Frankfurter.</p>
              )}
            </div>
          ) : (
            <p>No currency data available.</p>
          )}
        </DataCard>

        <DataCard title="Public Holidays" eyebrow={country.code || 'Nager'} state={holidaysState}>
          {holidaysState.data?.length > 0 ? (
            <div className="holiday-list">
              <p className="muted-text">{holidaysState.data.length} upcoming public holidays</p>
              {holidaysState.data.map((holiday) => (
                <div className="holiday-item" key={`${holiday.date}-${holiday.name}`}>
                  <time dateTime={holiday.date}>
                    {new Date(`${holiday.date}T00:00:00`).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                  <span>{holiday.localName || holiday.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <p>No upcoming public holidays found.</p>
          )}
        </DataCard>

        <DataCard title="Local Dish" eyebrow="MealDB" state={mealState}>
          {mealState.data ? (
            <div className="meal-content">
              <img src={mealState.data.image} alt={mealState.data.name} />
              <div className="meal-copy">
                <h3>{mealState.data.name}</h3>
                <p>
                  {mealState.data.category || 'Local dish'} from {mealState.data.area || country.commonName}
                </p>
                <div className="meal-links">
                  {mealState.data.source && (
                    <a href={mealState.data.source} target="_blank" rel="noreferrer">
                      Recipe
                    </a>
                  )}
                  {mealState.data.youtubeLink && (
                    <a href={mealState.data.youtubeLink} target="_blank" rel="noreferrer">
                      Video
                    </a>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <p>No local meal data available.</p>
          )}
        </DataCard>
      </section>
    </main>
  )
}

export default DestinationDetails
