import React from 'react'
import { Route, Switch } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'
import { ROUTES } from '../utils/constants'

import HomePage from '../Pages/Home/HomePage'
import ListAllCocktails from '../Pages/Cocktails/ListAllCocktails'
import CustomCocktail from '../Pages/CustomCocktail/CustomCocktail'
import UserProfile from '../Pages/Profile/UserProfile'
import ShoppingCard from '../Pages/Payment/ShoppingCard'

const AppRoutes = () => {
  return (
    <Switch>
      <Route exact path={ROUTES.HOME} component={HomePage} />
      <Route path={ROUTES.COCKTAILS} component={ListAllCocktails} />
      <Route path={ROUTES.CUSTOM_COCKTAIL} component={CustomCocktail} />
      <Route path={ROUTES.CART} component={ShoppingCard} />
      
      <PrivateRoute path={ROUTES.PROFILE} component={UserProfile} />
      <PrivateRoute path={ROUTES.PAYMENT} component={ShoppingCard} />
    </Switch>
  )
}

export default AppRoutes
