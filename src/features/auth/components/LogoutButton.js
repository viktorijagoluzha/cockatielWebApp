import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { Button } from 'react-bootstrap'

const LogoutButton = () => {
  const { logout, isAuthenticated } = useAuth0()

  return (
    isAuthenticated && (
      <Button
        variant='link'
        onClick={() => logout({ returnTo: window.location.origin })}
        className='text-decoration-none text-dark w-100 text-start p-0'
      >
        Одјави се
      </Button>
    )
  )
}

export default LogoutButton
