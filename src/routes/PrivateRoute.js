import React from 'react'
import { Route, Redirect } from 'react-router-dom'
import { useAuth0 } from '@auth0/auth0-react'
import { Spinner, Container } from 'react-bootstrap'
import { ROUTES } from '../utils/constants'

const PrivateRoute = ({ component: Component, ...rest }) => {
  const { isAuthenticated, isLoading } = useAuth0()

  if (isLoading) {
    return (
      <Container className='text-center py-5'>
        <Spinner animation='border' variant='warning' />
        <p className='mt-3'>Се вчитува...</p>
      </Container>
    )
  }

  return (
    <Route
      {...rest}
      render={(props) =>
        isAuthenticated ? (
          <Component {...props} />
        ) : (
          <Redirect
            to={{
              pathname: ROUTES.HOME,
              state: { from: props.location }
            }}
          />
        )
      }
    />
  )
}

export default PrivateRoute
