import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { Button } from 'react-bootstrap'

const LoginButton = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0()

  return (
    !isAuthenticated && (
      <Button
        variant='link'
        onClick={() => loginWithRedirect()}
        className='text-decoration-none text-dark w-100 text-start p-0'
      >
        Најави се
      </Button>
    )
  )
}

export default LoginButton
