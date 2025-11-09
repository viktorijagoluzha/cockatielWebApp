cockatielreact/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── bird.jpg
│   │   │   ├── pay.jpg
│   │   │   └── logo.png
│   │   └── styles/
│   │       └── global.css
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button/
│   │   │   │   ├── Button.js
│   │   │   │   └── Button.css
│   │   │   ├── Card/
│   │   │   │   ├── Card.js
│   │   │   │   └── Card.css
│   │   │   └── Spinner/
│   │   │       ├── Spinner.js
│   │   │       └── Spinner.css
│   │   ├── layout/
│   │   │   ├── Header/
│   │   │   │   ├── UpperNav.js
│   │   │   │   └── UpperNav.css
│   │   │   ├── Footer/
│   │   │   │   ├── Footer.js
│   │   │   │   └── Footer.css
│   │   │   └── Layout.js
│   │   ├── cocktails/
│   │   │   ├── CocktailCard/
│   │   │   │   ├── CocktailCard.js
│   │   │   │   └── CocktailCard.css
│   │   │   ├── CocktailList/
│   │   │   │   ├── CocktailList.js
│   │   │   │   └── CocktailList.css
│   │   │   └── CocktailSearch/
│   │   │       ├── CocktailSearch.js
│   │   │       └── CocktailSearch.css
│   │   └── cart/
│   │       ├── CartItem/
│   │       │   ├── CartItem.js
│   │       │   └── CartItem.css
│   │       └── CartSummary/
│   │           ├── CartSummary.js
│   │           └── CartSummary.css
│   ├── pages/
│   │   ├── Home/
│   │   │   ├── HomePage.js
│   │   │   └── HomePage.css
│   │   ├── Cocktails/
│   │   │   ├── ListAllCocktails.js
│   │   │   └── ListAllCocktails.css
│   │   ├── CustomCocktail/
│   │   │   ├── CustomCocktail.js
│   │   │   └── CustomCocktail.css
│   │   ├── Profile/
│   │   │   ├── UserProfile.js
│   │   │   ├── EditProfile.js
│   │   │   ├── UserProfile.css
│   │   │   └── EditProfile.css
│   │   ├── Cart/
│   │   │   ├── ShoppingCart.js
│   │   │   └── ShoppingCart.css
│   │   └── Payment/
│   │       ├── StripePayment.js
│   │       └── StripePayment.css
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── LoginButton.js
│   │   │   │   ├── LogoutButton.js
│   │   │   │   ├── Login.js
│   │   │   │   ├── Register.js
│   │   │   │   └── Auth.css
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.js
│   │   │   └── context/
│   │   │       └── AuthContext.js
│   │   └── orders/
│   │       ├── components/
│   │       ├── hooks/
│   │       └── services/
│   ├── hooks/
│   │   ├── useAxiosGet.js
│   │   ├── useLocalStorage.js
│   │   └── useCocktails.js
│   ├── services/
│   │   ├── api/
│   │   │   ├── axios.config.js
│   │   │   ├── cocktailApi.js
│   │   │   ├── orderApi.js
│   │   │   └── userApi.js
│   │   └── stripe/
│   │       └── stripeService.js
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── context/
│   │   ├── CartContext.js
│   │   └── ThemeContext.js
│   ├── routes/
│   │   ├── AppRoutes.js
│   │   ├── PrivateRoute.js
│   │   └── PublicRoute.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── .env
├── .gitignore
├── package.json
└── README.md