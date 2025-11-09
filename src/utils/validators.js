export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

export const isValidPhone = (phone) => {
  const regex = /^[0-9]{9,15}$/
  return regex.test(phone.replace(/\s/g, ''))
}

export const isRequired = (value) => {
  return value && value.trim().length > 0
}

export const minLength = (value, min) => {
  return value && value.length >= min
}

export const maxLength = (value, max) => {
  return value && value.length <= max
}

export const isStrongPassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
  return regex.test(password)
}

export const isValidUrl = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}
