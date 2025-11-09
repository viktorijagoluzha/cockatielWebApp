import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { useTranslation } from 'react-i18next'
import './Footer.css'

const Footer = () => {
  const { t } = useTranslation()
  const [numbers, setNumbers] = React.useState([]);
  
  return (
    <footer className='bg-dark text-light py-4 mt-5'>
      <Container>
        <Row>
          <Col md={4} className='mb-3 mb-md-0'>
            <h5 className='fw-bold'>{t('footer.brand')}</h5>
            <p className='text-muted small'>
              {t('footer.brandDesc')}
            </p>
          </Col>
          <Col md={4} className='mb-3 mb-md-0'>
            <h6 className='fw-bold mb-3'>{t('footer.socialMedia')}</h6>
            <div className='d-flex gap-3'>
              <a href='#' className='text-light text-decoration-none hover-link'>
                <i className='fab fa-twitter'></i> {t('footer.twitter')}
              </a>
              <a href='#' className='text-light text-decoration-none hover-link'>
                <i className='fab fa-facebook'></i> {t('footer.facebook')}
              </a>
            </div>
          </Col>
          <Col md={4}>
            <h6 className='fw-bold mb-3'>{t('footer.contact')}</h6>
            <p className='mb-0 small'>
              <i className='fas fa-phone'></i> {numbers.join(', ')}
            </p>
          </Col>
        </Row>
        <hr className='my-3 bg-secondary' />
        <p className='text-center text-muted small mb-0'>
          © {new Date().getFullYear()} Cockatiel. {t('footer.allRightsReserved')}
        </p>
      </Container>
    </footer>
  )
}

export default Footer
