import React, { useState, useEffect } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { Form, Button, Container, Card, Toast, Row, Col, Spinner, Badge } from 'react-bootstrap'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import { useCart } from '../../context/CartContext'

const CustomCocktail = () => {
  const { isAuthenticated } = useAuth0()
  const { t } = useTranslation()
  const { addToCart, isInCart } = useCart()
  
  const [name, setName] = useState('')
  const [alcohol, setAlcohol] = useState('')
  const [liker, setLiker] = useState('')
  const [sok, setSok] = useState('')
  const [other, setOther] = useState('')
  const [loading, setLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastVariant, setToastVariant] = useState('success')
  const [customCocktails, setCustomCocktails] = useState([])
  const [loadingCocktails, setLoadingCocktails] = useState(true)

  useEffect(() => {
    console.log('Custom cocktails state updated:', customCocktails)
  }, [customCocktails])

  const alcoholOptions = [
    { value: 'gin', label: t('customCocktail.alcoholTypes.gin') },
    { value: 'vodka', label: t('customCocktail.alcoholTypes.vodka') },
    { value: 'whiskey', label: t('customCocktail.alcoholTypes.whiskey') },
    { value: 'rum', label: t('customCocktail.alcoholTypes.rum') },
    { value: 'tequila', label: t('customCocktail.alcoholTypes.tequila') }
  ]

  const liqueurOptions = [
    { value: 'aperol', label: t('customCocktail.liqueurTypes.aperol') },
    { value: 'limoncello', label: t('customCocktail.liqueurTypes.limoncello') },
    { value: 'strawberry', label: t('customCocktail.liqueurTypes.strawberry') },
    { value: 'campari', label: t('customCocktail.liqueurTypes.campari') }
  ]

  const juiceOptions = [
    { value: 'sprite', label: t('customCocktail.juiceTypes.sprite') },
    { value: 'pineapple', label: t('customCocktail.juiceTypes.pineapple') },
    { value: 'lemon', label: t('customCocktail.juiceTypes.lemon') }
  ]

  const otherOptions = [
    { value: 'lemon', label: t('customCocktail.otherTypes.lemon') },
    { value: 'ice', label: t('customCocktail.otherTypes.ice') }
  ]

  useEffect(() => {
    console.log('useEffect triggered, isAuthenticated:', isAuthenticated)
    if (isAuthenticated) {
      console.log('Calling fetchCustomCocktails...')
      fetchCustomCocktails()
    } else {
      console.log('Not authenticated, skipping fetch')
    }
  }, [isAuthenticated])

  const fetchCustomCocktails = async () => {
    console.log('fetchCustomCocktails started')
    try {
      setLoadingCocktails(true)
      const response = await axios.get('https://6910dbef7686c0e9c20be658.mockapi.io/customcocktails')
      console.log('Fetched cocktails from API:', response.data)
      console.log('Number of cocktails:', response.data.length)
      setCustomCocktails(response.data)
    } catch (error) {
      console.error('Error fetching custom cocktails:', error)
      setCustomCocktails([])
    } finally {
      setLoadingCocktails(false)
      console.log('fetchCustomCocktails completed')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const newCocktail = {
      name,
      alcohol,
      liker,
      sok,
      other
    }

    console.log('Submitting cocktail:', newCocktail)

    try {
      const response = await axios.post('https://6910dbef7686c0e9c20be658.mockapi.io/customcocktails', newCocktail)
      console.log('New cocktail created in API:', response.data)
      console.log('Response data fields:', Object.keys(response.data))
      
      setCustomCocktails(prevCocktails => [response.data, ...prevCocktails])
      
      setToastMessage(t('customCocktail.successMessage'))
      setToastVariant('success')
      setShowToast(true)
      
      setName('')
      setAlcohol('')
      setLiker('')
      setSok('')
      setOther('')
    } catch (error) {
      console.error('Error creating cocktail:', error)
      setToastMessage(t('customCocktail.errorMessage'))
      setToastVariant('danger')
      setShowToast(true)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCocktail = async (id) => {
    try {
      await axios.delete(`https://6910dbef7686c0e9c20be658.mockapi.io/customcocktails/${id}`)
      
      setCustomCocktails(prevCocktails => prevCocktails.filter(cocktail => cocktail.id !== id))
      
      setToastMessage(t('customCocktail.deleteSuccess'))
      setToastVariant('success')
      setShowToast(true)
    } catch (error) {
      console.error('Error deleting cocktail:', error)
      setToastMessage(t('customCocktail.deleteError'))
      setToastVariant('danger')
      setShowToast(true)
    }
  }

  const handleAddToCart = (cocktail) => {
    const cartItem = {
      id: `custom-${cocktail.id}`,
      name: cocktail.name,
      price: 15.99,
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=150&h=150&fit=crop',
      strDrink: cocktail.name,
      ingredients: [
        cocktail.alcohol,
        cocktail.liker,
        cocktail.sok || cocktail.juice,
        cocktail.other || cocktail.others
      ].filter(Boolean).join(', ')
    }
    
    addToCart(cartItem)
    setToastMessage(t('customCocktail.addedToCart') || 'Added to cart!')
    setToastVariant('success')
    setShowToast(true)
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-5 text-center">
        <Card className="shadow-sm">
          <Card.Body className="p-5">
            <div className="mb-3">
              <i className="bi bi-lock" style={{ fontSize: '3rem', color: '#6c757d' }}></i>
            </div>
            <h3>{t('customCocktail.loginRequired')}</h3>
          </Card.Body>
        </Card>
      </Container>
    )
  }

  return (
    <Container className="py-5">
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999 }}>
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          delay={3000}
          autohide
          bg={toastVariant}
        >
          <Toast.Header>
            <strong className="me-auto">
              {toastVariant === 'success' ? '' : ''} {t('customCocktail.title')}
            </strong>
          </Toast.Header>
          <Toast.Body className="text-white">{toastMessage}</Toast.Body>
        </Toast>
      </div>

      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h2 className="mb-4 text-center"> {t('customCocktail.title')}</h2>
          
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={12}>
                <Form.Group className="mb-3" controlId="cocktailName">
                  <Form.Label>{t('customCocktail.cocktailName')}</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder={t('customCocktail.enterName')}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="alcohol">
                  <Form.Label>{t('customCocktail.alcohol')}</Form.Label>
                  <Form.Control
                    as="select"
                    value={alcohol}
                    onChange={(e) => setAlcohol(e.target.value)}
                    required
                  >
                    <option value="">{t('customCocktail.selectAlcohol')}</option>
                    {alcoholOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Control>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="liqueur">
                  <Form.Label>{t('customCocktail.liqueur')}</Form.Label>
                  <Form.Control
                    as="select"
                    value={liker}
                    onChange={(e) => setLiker(e.target.value)}
                    required
                  >
                    <option value="">{t('customCocktail.selectLiqueur')}</option>
                    {liqueurOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Control>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="juice">
                  <Form.Label>{t('customCocktail.juice')}</Form.Label>
                  <Form.Control
                    as="select"
                    value={sok}
                    onChange={(e) => setSok(e.target.value)}
                    required
                  >
                    <option value="">{t('customCocktail.selectJuice')}</option>
                    {juiceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Control>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="other">
                  <Form.Label>{t('customCocktail.other')}</Form.Label>
                  <Form.Control
                    as="select"
                    value={other}
                    onChange={(e) => setOther(e.target.value)}
                    required
                  >
                    <option value="">{t('customCocktail.selectOther')}</option>
                    {otherOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Control>
                </Form.Group>
              </Col>
            </Row>

            <div className="d-grid gap-2 mt-4">
              <Button 
                variant="primary" 
                type="submit" 
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                      className="me-2"
                    />
                    {t('common.loading')}
                  </>
                ) : (
                  <> {t('customCocktail.submit')}</>
                )}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      {/* Display Custom Cocktails List */}
      <div className="mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="mb-0">🍸 {t('customCocktail.myCocktails')} ({customCocktails.length})</h3>
          <Button 
            variant="outline-primary" 
            size="sm"
            onClick={fetchCustomCocktails}
            disabled={loadingCocktails}
          >
            {loadingCocktails ? (
              <Spinner animation="border" size="sm" />
            ) : (
              <>🔄 {t('customCocktail.refresh')}</>
            )}
          </Button>
        </div>
        
        {loadingCocktails ? (
          <div className="text-center py-5">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">{t('common.loading')}</span>
            </Spinner>
          </div>
        ) : customCocktails.length === 0 ? (
          <Card className="shadow-sm">
            <Card.Body className="text-center py-5">
              <p className="text-muted mb-0">{t('customCocktail.noCocktails')}</p>
              {/* Debug info */}
              <small className="text-muted d-block mt-2">
                Debug: Array length = {customCocktails.length}, isArray = {Array.isArray(customCocktails).toString()}
              </small>
            </Card.Body>
          </Card>
        ) : (
          <Row>
            {customCocktails.map((cocktail) => {
              console.log('Rendering cocktail:', cocktail)
              return (
              <Col md={6} lg={4} key={cocktail.id} className="mb-4">
                <Card className="shadow-sm h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="mb-0">{cocktail.name}</h5>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => handleDeleteCocktail(cocktail.id)}
                      >
                        🗑️
                      </Button>
                    </div>
                    
                    <div className="mb-2">
                      <strong>🍾 Alcohol:</strong>{' '}
                      <Badge bg="primary" className="me-2">
                        {alcoholOptions.find(opt => opt.value === cocktail.alcohol)?.label || cocktail.alcohol || 'N/A'}
                      </Badge>
                      <small className="text-muted">({cocktail.alcohol})</small>
                    </div>
                    
                    <div className="mb-2">
                      <strong>🍸 Liqueur:</strong>{' '}
                      <Badge bg="secondary" className="me-2">
                        {liqueurOptions.find(opt => opt.value === cocktail.liker)?.label || cocktail.liker || 'N/A'}
                      </Badge>
                      <small className="text-muted">({cocktail.liker})</small>
                    </div>
                    
                    <div className="mb-2">
                      <strong>🧃 Juice:</strong>{' '}
                      <Badge bg="info" className="me-2">
                        {juiceOptions.find(opt => opt.value === (cocktail.sok || cocktail.juice))?.label || cocktail.sok || cocktail.juice || 'N/A'}
                      </Badge>
                      <small className="text-muted">({cocktail.sok || cocktail.juice})</small>
                    </div>
                    
                    <div className="mb-2">
                      <strong>➕ Other:</strong>{' '}
                      <Badge bg="success">
                        {otherOptions.find(opt => opt.value === (cocktail.other || cocktail.others))?.label || cocktail.other || cocktail.others || 'N/A'}
                      </Badge>
                      <small className="text-muted">({cocktail.other || cocktail.others})</small>
                    </div>
                    
                    {/* Add to Cart Button */}
                    <div className="d-grid gap-2 mt-3">
                      <Button 
                        variant={isInCart(`custom-${cocktail.id}`) ? "success" : "primary"}
                        onClick={() => handleAddToCart(cocktail)}
                        disabled={isInCart(`custom-${cocktail.id}`)}
                      >
                        {isInCart(`custom-${cocktail.id}`) ? (
                          <>✓ {t('cart.inCart') || 'In Cart'}</>
                        ) : (
                          <>🛒 {t('cart.addToCart') || 'Add to Cart'}</>
                        )}
                      </Button>
                    </div>
                    
                  </Card.Body>
                </Card>
              </Col>
              )
            })}
          </Row>
        )}
      </div>
    </Container>
  )
}

export default CustomCocktail
