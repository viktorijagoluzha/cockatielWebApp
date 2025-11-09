import React, { useState, useRef } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { useTranslation } from 'react-i18next'
import { Card, Container, Row, Col, Button, Spinner, Badge, Form, Modal } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CocktailCard from '../Cart/CocktailCard'
import { useAxiosGet } from '../../hooks/useAxiosGet'
import { ROUTES } from '../../utils/constants'
import { useLocalStorage } from '../../hooks/useLocalStorage'

const UserProfile = () => {
  const { t } = useTranslation()
  const { user, isAuthenticated, isLoading } = useAuth0()
  const { data, loading, error } = useAxiosGet('https://605b3c3427f0050017c0698d.mockapi.io/ordered')
  
  const [customPicture, setCustomPicture] = useLocalStorage('profilePicture', null)
  const [imagePreview, setImagePreview] = useState(customPicture)
  const fileInputRef = useRef(null)

  const [profileInfo, setProfileInfo] = useLocalStorage('profileInfo', {
    name: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bio: ''
  })

  const [showEditModal, setShowEditModal] = useState(false)
  const [editForm, setEditForm] = useState({
    name: profileInfo.name || user?.name || '',
    firstName: profileInfo.firstName || user?.given_name || '',
    lastName: profileInfo.lastName || user?.family_name || '',
    email: profileInfo.email || user?.email || '',
    phone: profileInfo.phone || '',
    bio: profileInfo.bio || ''
  })

  const handleEditClick = () => {
    setEditForm({
      name: profileInfo.name || user?.name || '',
      firstName: profileInfo.firstName || user?.given_name || '',
      lastName: profileInfo.lastName || user?.family_name || '',
      email: profileInfo.email || user?.email || '',
      phone: profileInfo.phone || '',
      bio: profileInfo.bio || ''
    })
    setShowEditModal(true)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSaveProfile = () => {
    setProfileInfo(editForm)
    setShowEditModal(false)
  }

  const getDisplayValue = (customValue, defaultValue) => {
    return customValue || defaultValue || '-'
  }

  const handleImageChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB')
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result
        setCustomPicture(base64String)
        setImagePreview(base64String)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleRemovePicture = () => {
    setCustomPicture(null)
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getProfilePicture = () => {
    if (imagePreview) return imagePreview
    if (user?.picture) return user.picture
    return 'https://via.placeholder.com/150?text=No+Image'
  }

  if (isLoading) {
    return (
      <Container className='text-center py-5'>
        <Spinner animation='border' variant='primary' />
        <p className='mt-3'>{t('common.loading')}</p>
      </Container>
    )
  }

  if (!isAuthenticated) {
    return (
      <Container className='py-5'>
        <div className='alert alert-warning text-center'>
          <h4>{t('profile.loginRequired')}</h4>
        </div>
      </Container>
    )
  }

  return (
    <Container className='py-5'>
      <Card className='shadow-sm'>
        <Card.Body>
          <Row className='align-items-center mb-4'>
            <Col md={3} className='text-center mb-3 mb-md-0'>
              <div className='position-relative d-inline-block'>
                <img
                  className='rounded-circle'
                  alt='Profile'
                  src={getProfilePicture()}
                  style={{ width: '150px', height: '150px', objectFit: 'cover', border: '3px solid #ffc107' }}
                />
                {imagePreview && (
                  <Badge 
                    bg='success' 
                    className='position-absolute top-0 start-100 translate-middle'
                    style={{ cursor: 'default' }}
                  >
                    ✓
                  </Badge>
                )}
              </div>
              
              <input
                ref={fileInputRef}
                type='file'
                accept='image/*'
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
              
              <div className='mt-3'>
                <Button
                  variant='outline-warning'
                  size='sm'
                  onClick={handleUploadClick}
                  className='me-2'
                >
                  📷 {t('profile.uploadPicture')}
                </Button>
                {imagePreview && (
                  <Button
                    variant='outline-danger'
                    size='sm'
                    onClick={handleRemovePicture}
                  >
                    🗑️ {t('profile.removePicture')}
                  </Button>
                )}
              </div>
            </Col>
            <Col md={9}>
              <Card.Title className='fs-2 fw-bold mb-3'>
                {getDisplayValue(profileInfo.name, user?.name)}
              </Card.Title>
              <hr />
              <div className='mb-2'>
                <strong>{t('profile.firstName')}:</strong> {getDisplayValue(profileInfo.firstName, user?.given_name)}
              </div>
              <div className='mb-2'>
                <strong>{t('profile.lastName')}:</strong> {getDisplayValue(profileInfo.lastName, user?.family_name)}
              </div>
              <div className='mb-2'>
                <strong>{t('profile.email')}:</strong> {getDisplayValue(profileInfo.email, user?.email)}
              </div>
              {profileInfo.phone && (
                <div className='mb-2'>
                  <strong>{t('profile.phone')}:</strong> {profileInfo.phone}
                </div>
              )}
              {profileInfo.bio && (
                <div className='mb-3'>
                  <strong>{t('profile.bio')}:</strong> 
                  <p className='mt-1 text-muted'>{profileInfo.bio}</p>
                </div>
              )}
              <Button 
                onClick={handleEditClick} 
                variant='warning' 
                className='fw-bold'
              >
                {t('profile.editProfile')}
              </Button>
            </Col>
          </Row>

          <div className='mt-4'>
            <h4 className='fw-bold mb-3'>{t('profile.recentPurchases')}</h4>
            
            {loading ? (
              <div className='text-center py-3'>
                <Spinner animation='border' variant='primary' size='sm' />
                <p className='mt-2'>{t('common.loading')}</p>
              </div>
            ) : data && data.length > 0 ? (
              <Row xs={1} md={2} lg={3} xl={4} className='g-3'>
                {data.map((entry, index) => (
                  <Col key={index}>
                    <CocktailCard Title={entry.orderName} Content={entry.orderCat} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div className='alert alert-info text-center'>
                <p className='mb-0'>{t('profile.noPurchases')}</p>
              </div>
            )}
          </div>
        </Card.Body>
      </Card>

      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size='lg'>
        <Modal.Header closeButton>
          <Modal.Title>{t('profile.editProfile')}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className='mb-3'>
                  <Form.Label>{t('profile.fullName')}</Form.Label>
                  <Form.Control
                    type='text'
                    name='name'
                    value={editForm.name}
                    onChange={handleInputChange}
                    placeholder={t('profile.enterFullName')}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className='mb-3'>
                  <Form.Label>{t('profile.email')}</Form.Label>
                  <Form.Control
                    type='email'
                    name='email'
                    value={editForm.email}
                    onChange={handleInputChange}
                    placeholder={t('profile.enterEmail')}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className='mb-3'>
                  <Form.Label>{t('profile.firstName')}</Form.Label>
                  <Form.Control
                    type='text'
                    name='firstName'
                    value={editForm.firstName}
                    onChange={handleInputChange}
                    placeholder={t('profile.enterFirstName')}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className='mb-3'>
                  <Form.Label>{t('profile.lastName')}</Form.Label>
                  <Form.Control
                    type='text'
                    name='lastName'
                    value={editForm.lastName}
                    onChange={handleInputChange}
                    placeholder={t('profile.enterLastName')}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className='mb-3'>
              <Form.Label>{t('profile.phone')}</Form.Label>
              <Form.Control
                type='tel'
                name='phone'
                value={editForm.phone}
                onChange={handleInputChange}
                placeholder={t('profile.enterPhone')}
              />
            </Form.Group>

            <Form.Group className='mb-3'>
              <Form.Label>{t('profile.bio')}</Form.Label>
              <Form.Control
                as='textarea'
                rows={3}
                name='bio'
                value={editForm.bio}
                onChange={handleInputChange}
                placeholder={t('profile.enterBio')}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={() => setShowEditModal(false)}>
            {t('profile.cancel')}
          </Button>
          <Button variant='warning' onClick={handleSaveProfile}>
            {t('profile.saveChanges')}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default UserProfile
