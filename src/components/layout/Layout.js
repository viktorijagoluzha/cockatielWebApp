import React from 'react'
import UpperNav from './Header/UpperNav'
import Footer from './Footer/Footer'
import './Layout.css'

const Layout = ({ children }) => {
  return (
    <div className='app-wrapper'>
      <UpperNav />
      <main className='main-content'>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
