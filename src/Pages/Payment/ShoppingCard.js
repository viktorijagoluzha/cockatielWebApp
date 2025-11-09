import React, { useState } from 'react'
import { Container, Row, Col, Card, Button, ListGroup, Badge, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useCart } from '../../context/CartContext'
import { ROUTES } from '../../utils/constants'
import './ShoppingCard.css'

const ShoppingCard = () => {
  const { t } = useTranslation()
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()

  if (cartItems.length === 0) {
    return (
      <Container className='py-5'>
        <Alert variant='info' className='text-center'>
          <h3>{t('cart.emptyCart')}</h3>
          <p>{t('cart.emptyCartDesc')}</p>
          <Button as={Link} to={ROUTES.COCKTAILS} variant='warning' className='mt-3'>
            {t('cart.browseCocktails')}
          </Button>
        </Alert>
      </Container>
    )
  }

  return (
    <Container className='py-5'>
      <h1 className='text-center mb-4 fw-bold'>{t('cart.title')}</h1>
      
      <Row>
        <Col lg={8}>
          <Card className='shadow-sm mb-4'>
            <Card.Body>
              <ListGroup variant='flush'>
                {cartItems.map((item) => (
                  <ListGroup.Item key={item.id} className='py-3'>
                    <Row className='align-items-center'>
                      <Col md={2}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className='img-fluid rounded'
                          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        />
                      </Col>
                      <Col md={4}>
                        <h5 className='mb-1'>{item.name}</h5>
                        <small className='text-muted'>{item.category}</small>
                        {item.measure && (
                          <div>
                            <Badge bg='secondary'>{item.measure}</Badge>
                          </div>
                        )}
                      </Col>
                      <Col md={2} className='text-center'>
                        <div className='d-flex align-items-center justify-content-center gap-2'>
                          <Button
                            variant='outline-secondary'
                            size='sm'
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            -
                          </Button>
                          <span className='fw-bold'>{item.quantity}</span>
                          <Button
                            variant='outline-secondary'
                            size='sm'
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </Button>
                        </div>
                      </Col>
                      <Col md={2} className='text-center'>
                        <strong>{item.price * item.quantity} {t('cart.currency')}</strong>
                      </Col>
                      <Col md={2} className='text-end'>
                        <Button
                          variant='outline-danger'
                          size='sm'
                          onClick={() => removeFromCart(item.id)}
                        >
                          {t('cart.delete')}
                        </Button>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
          
          <Button variant='outline-danger' onClick={clearCart}>
            {t('cart.clearCart')}
          </Button>
        </Col>

        <Col lg={4}>
          <Card className='shadow-sm sticky-top' style={{ top: '100px' }}>
            <Card.Body>
              <h4 className='mb-4'>{t('cart.orderSummary')}</h4>
              
              <div className='d-flex justify-content-between mb-2'>
                <span>{t('cart.totalProducts')}</span>
                <strong>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</strong>
              </div>
              
              <div className='d-flex justify-content-between mb-3'>
                <span>{t('cart.subtotal')}</span>
                <strong>{getTotalPrice()} {t('cart.currency')}</strong>
              </div>
              
              <div className='d-flex justify-content-between mb-3 pb-3 border-bottom'>
                <span>{t('cart.delivery')}</span>
                <strong className='text-success'>{t('cart.deliveryFree')}</strong>
              </div>
              
              <div className='d-flex justify-content-between mb-4'>
                <h5>{t('cart.total')}</h5>
                <h5 className='text-warning'>{getTotalPrice()} {t('cart.currency')}</h5>
              </div>
              
              <Button
                as={Link}
                to={ROUTES.PAYMENT}
                variant='warning'
                className='w-100 fw-bold mb-2'
                size='lg'
              >
                {t('cart.proceedToPayment')}
              </Button>
              
              <Button
                as={Link}
                to={ROUTES.COCKTAILS}
                variant='outline-secondary'
                className='w-100'
              >
                {t('cart.continueShopping')}
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default ShoppingCard
