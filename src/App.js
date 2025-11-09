import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { Auth0Provider } from '@auth0/auth0-react'
import Layout from './components/layout/Layout'
import AppRoutes from './routes/AppRoutes'
import { CartProvider } from './context/CartContext'
import './i18n'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const domain = process.env.REACT_APP_AUTH0_DOMAIN
  const clientId = process.env.REACT_APP_AUTH0_CLIENT_ID

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      redirectUri={window.location.origin}
    >
      <CartProvider>
        <Router>
          <Layout>
            <AppRoutes />
          </Layout>
        </Router>
      </CartProvider>
    </Auth0Provider>
  )
}

export default App

