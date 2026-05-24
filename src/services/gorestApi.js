const GOREST_BASE_URL = 'https://gorest.co.in/public/v2'
const GOREST_TOKEN = import.meta.env.VITE_GOREST_TOKEN
const LOCAL_USERS_KEY = 'bf_local_users'

function getLocalUsers() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '[]')
  } catch {
    localStorage.removeItem(LOCAL_USERS_KEY)
    return []
  }
}

function saveLocalUsers(users) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users))
}

function getAuthHeaders() {
  const headers = {
    'Content-Type': 'application/json',
  }

  if (GOREST_TOKEN) {
    headers.Authorization = `Bearer ${GOREST_TOKEN}`
  }

  return headers
}

async function handleGoRestResponse(response) {
  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const errorMessage = Array.isArray(data)
      ? data.map((error) => error.message).join(', ')
      : data?.message || 'Something went wrong with GoRest.'

    throw new Error(errorMessage)
  }

  return data
}

function createLocalUser({ name, email, gender, homeCountry }) {
  const users = getLocalUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const exists = users.some((user) => user.email.toLowerCase() === normalizedEmail)

  if (exists) {
    throw new Error('This email is already registered locally.')
  }

  const user = {
    id: `local-${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    gender,
    status: 'active',
    homeCountry: homeCountry.trim(),
    source: 'local-demo',
  }

  saveLocalUsers([user, ...users])
  return user
}

export async function registerUser({ name, email, gender, homeCountry }) {
  if (!GOREST_TOKEN) {
    return createLocalUser({ name, email, gender, homeCountry })
  }

  const response = await fetch(`${GOREST_BASE_URL}/users`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      name: name.trim(),
      email: email.trim(),
      gender,
      status: 'active',
    }),
  })

  const user = await handleGoRestResponse(response)
  return {
    ...user,
    homeCountry: homeCountry.trim(),
    source: 'gorest',
  }
}

export async function findUserByEmail(email) {
  const normalizedEmail = email.trim().toLowerCase()

  if (!GOREST_TOKEN) {
    return getLocalUsers().find((user) => user.email.toLowerCase() === normalizedEmail) ?? null
  }

  const encodedEmail = encodeURIComponent(normalizedEmail)
  const response = await fetch(`${GOREST_BASE_URL}/users?email=${encodedEmail}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })

  const users = await handleGoRestResponse(response)
  return users[0] ?? null
}
