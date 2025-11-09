import React from 'react'
import { Nav, Navbar, NavDropdown, Container, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useAuth0 } from '@auth0/auth0-react'
import { useTranslation } from 'react-i18next'
import LoginButton from '../../../features/auth/components/LoginButton'
import LogoutButton from '../../../features/auth/components/LogoutButton'
import LanguageSwitcher from '../../LanguageSwitcher/LanguageSwitcher'
import { useCart } from '../../../context/CartContext'
import { ROUTES } from '../../../utils/constants'
import './UpperNav.css'

function UpperNav() {
  const { t } = useTranslation()
  const { isAuthenticated } = useAuth0()
  const { getTotalItems } = useCart()

  return (
    <Navbar bg='dark' variant='dark' expand='lg' sticky='top' className='shadow-sm'>
      <Container>
        <Navbar.Brand as={Link} to={ROUTES.HOME} className='fw-bold'>
          {t('nav.brand')}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls='navbar-nav' />
        <Navbar.Collapse id='navbar-nav'>
          <Nav className='me-auto'>
            <NavDropdown title={t('nav.cocktails')} id='cocktails-dropdown'>
              <NavDropdown.Item as={Link} to={ROUTES.COCKTAILS}>
                {t('nav.popularCocktails')}
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title={t('nav.createCocktail')} id='create-dropdown'>
              <NavDropdown.Item as={Link} to={ROUTES.CUSTOM_COCKTAIL}>
                {t('nav.customCocktail')}
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to={ROUTES.CART} className='position-relative'>
              {t('nav.cart')}
              {getTotalItems() > 0 && (
                <Badge
                  bg='warning'
                  text='dark'
                  pill
                  className='position-absolute top-0 start-100 translate-middle'
                >
                  {getTotalItems()}
                </Badge>
              )}
            </Nav.Link>
            <NavDropdown title={isAuthenticated ? t('nav.profile') : t('nav.myAccount')} id='account-dropdown' align='end'>
              {isAuthenticated && (
                <>
                  <NavDropdown.Item as={Link} to={ROUTES.PROFILE}>
                    👤 {t('nav.profile')}
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                </>
              )}
              <NavDropdown.Item>
                <LoginButton />
              </NavDropdown.Item>
              {isAuthenticated && (
                <NavDropdown.Item>
                  <LogoutButton />
                </NavDropdown.Item>
              )}
            </NavDropdown>
            <LanguageSwitcher />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default UpperNav
