# Quick Import Reference

## Common Imports

### Constants & Routes
```javascript
import { ROUTES, API_ENDPOINTS, ALCOHOL_TYPES } from '../utils/constants'
```

### Helper Functions
```javascript
import { calculatePrice, getIngredients, formatCurrency } from '../utils/helpers'
```

### Validators
```javascript
import { isValidEmail, isValidPhone, isRequired } from '../utils/validators'
```

### Custom Hooks
```javascript
import { useAxiosGet } from '../hooks/useAxiosGet'
import { useCocktails } from '../hooks/useCocktails'
import { useLocalStorage } from '../hooks/useLocalStorage'
```

### Context
```javascript
import { useCart } from '../context/CartContext'
```

### API Services
```javascript
import { cocktailApi } from '../services/api/cocktailApi'
import { orderApi } from '../services/api/orderApi'
import { userApi } from '../services/api/userApi'
```

### Layout Components
```javascript
import Layout from '../components/layout/Layout'
import UpperNav from '../components/layout/Header/UpperNav'
import Footer from '../components/layout/Footer/Footer'
```

### Auth Components
```javascript
import LoginButton from '../features/auth/components/LoginButton'
import LogoutButton from '../features/auth/components/LogoutButton'
```

## Usage Examples

### Using Constants
```javascript
import { Link } from 'react-router-dom'
import { ROUTES } from '../utils/constants'

<Link to={ROUTES.COCKTAILS}>View Cocktails</Link>
<Link to={ROUTES.CART}>Shopping Cart</Link>
```

### Using API Services
```javascript
import { cocktailApi } from '../services/api/cocktailApi'

// Search cocktails
const data = await cocktailApi.searchByName('margarita')

// Get random cocktail
const random = await cocktailApi.getRandom()

// Create order
import { orderApi } from '../services/api/orderApi'
await orderApi.create({ orderName: 'Mojito', price: 250 })
```

### Using Cart Context
```javascript
import { useCart } from '../context/CartContext'

function MyComponent() {
  const { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    getTotalPrice,
    getTotalItems 
  } = useCart()
  
  return (
    <div>
      <p>Items in cart: {getTotalItems()}</p>
      <p>Total: {getTotalPrice()} ден</p>
      <button onClick={() => addToCart({ id: 1, name: 'Mojito', price: 250 })}>
        Add to Cart
      </button>
    </div>
  )
}
```

### Using Custom Hooks
```javascript
import { useCocktails } from '../hooks/useCocktails'

function CocktailList() {
  const { cocktails, loading, error, refetch } = useCocktails('mojito')
  
  if (loading) return <Spinner />
  if (error) return <Alert>Error: {error}</Alert>
  
  return (
    <div>
      {cocktails.map(cocktail => (
        <CocktailCard key={cocktail.idDrink} cocktail={cocktail} />
      ))}
      <button onClick={() => refetch('margarita')}>Search Margarita</button>
    </div>
  )
}
```

### Using Helpers
```javascript
import { calculatePrice, getIngredients, formatCurrency } from '../utils/helpers'

const drink = { 
  strDrink: 'Mojito',
  strIngredient1: 'Rum',
  strIngredient2: 'Mint'
}

const price = calculatePrice(drink.strDrink) // 300 (based on name length)
const ingredients = getIngredients(drink) // ['Rum', 'Mint']
const formattedPrice = formatCurrency(price) // '300 ден'
```

### Using Validators
```javascript
import { isValidEmail, isValidPhone, isRequired } from '../utils/validators'

function validateForm(data) {
  const errors = {}
  
  if (!isRequired(data.name)) {
    errors.name = 'Name is required'
  }
  
  if (!isValidEmail(data.email)) {
    errors.email = 'Invalid email format'
  }
  
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Invalid phone number'
  }
  
  return errors
}
```

### Protected Routes
```javascript
import PrivateRoute from '../routes/PrivateRoute'
import UserProfile from '../pages/Profile/UserProfile'

<PrivateRoute path="/profile" component={UserProfile} />
```
