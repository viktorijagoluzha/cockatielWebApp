import React from 'react'
import { Container, Carousel, Button, Spinner, Row, Col, Card } from 'react-bootstrap'
import { useAxiosGet } from '../../hooks/useAxiosGet'
import { useAuth0 } from '@auth0/auth0-react'
import { useTranslation } from 'react-i18next'
import { calculatePrice } from '../../utils/helpers'
import pay from '../../assets/pay.jpg'
import bird from '../../assets/bird.jpg'
import './HomePage.css'

const HomePage = () => {
  const { t } = useTranslation()
  const url = `https://www.thecocktaildb.com/api/json/v1/1/random.php`
  const { data, error, loading } = useAxiosGet(url)
  const { isAuthenticated } = useAuth0()

  if (error) {
    return (
      <Container className='text-center mt-5'>
        <div className='alert alert-danger'>{t('home.errorLoading')}</div>
      </Container>
    )
  }

  if (loading) {
    return (
      <Container className='text-center p-5'>
        <Spinner animation='border' variant='primary' />
        <p className='mt-3'>{t('home.loading')}</p>
      </Container>
    )
  }

  const randomDrink = data?.drinks[0]
  const price = randomDrink ? calculatePrice(randomDrink.strDrink) : 0

  return (
    <div>
      <Carousel className='hero-carousel' interval={5000}>
        <Carousel.Item>
          <img className='d-block w-100 carousel-image' src={bird} alt='Welcome' />
          <Carousel.Caption className='modern-caption'>
            <div className='caption-content'>
              <h1 className='display-4 fw-bold mb-3'>{t('home.welcome')}</h1>
              <p className='lead'>
                {t('home.welcomeDescription')}
              </p>
            </div>
          </Carousel.Caption>
        </Carousel.Item>

        {randomDrink && (
          <Carousel.Item>
            <img className='d-block w-100 carousel-image' src={randomDrink.strDrinkThumb} alt='Featured' />
            <Carousel.Caption className='modern-caption'>
              <div className='caption-content'>
                <h2 className='display-5 fw-bold mb-3'>{t('home.ourSuggestion')}</h2>
                <h3 className='mb-3'>{randomDrink.strDrink}</h3>
                <p className='mb-2'><strong>{t('home.category')}:</strong> {randomDrink.strCategory}</p>
                <p className='mb-3'><strong>{t('home.price')}:</strong> {price} {t('common.currency')}</p>
                <Button variant='warning' size='lg' className='px-4'>
                  {t('home.orderNow')}
                </Button>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        )}

        <Carousel.Item>
          <img className='d-block w-100 carousel-image' src={pay} alt='Payment' />
          <Carousel.Caption className='modern-caption'>
            <div className='caption-content'>
              <h3 className='display-5 fw-bold'>{t('home.fastEasySecure')}</h3>
              <p className='lead'>{t('home.securePayment')}</p>
            </div>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <Container className='my-5'>
        <h2 className='text-center mb-5 fw-bold'>{t('home.whyChooseUs')}</h2>
        <Row>
          <Col md={4} className='mb-4'>
            <Card className='h-100 text-center border-0 shadow-sm feature-card'>
              <Card.Body>
                <div className='feature-icon mb-3'>🍸</div>
                <Card.Title className='fw-bold'>{t('home.bestCocktails')}</Card.Title>
                <Card.Text className='text-muted'>
                  {t('home.bestCocktailsDesc')}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className='mb-4'>
            <Card className='h-100 text-center border-0 shadow-sm feature-card'>
              <Card.Body>
                <div className='feature-icon mb-3'>⚡</div>
                <Card.Title className='fw-bold'>{t('home.fastDelivery')}</Card.Title>
                <Card.Text className='text-muted'>
                  {t('home.fastDeliveryDesc')}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className='mb-4'>
            <Card className='h-100 text-center border-0 shadow-sm feature-card'>
              <Card.Body>
                <div className='feature-icon mb-3'>🔒</div>
                <Card.Title className='fw-bold'>{t('home.securePaymentTitle')}</Card.Title>
                <Card.Text className='text-muted'>
                  {t('home.securePaymentDesc')}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default HomePage
