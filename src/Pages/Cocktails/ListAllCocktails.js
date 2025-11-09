import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  InputGroup,
  Spinner,
  Alert,
  Toast,
} from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useAxiosGet } from "../../hooks/useAxiosGet";
import { useCart } from "../../context/CartContext";
import { calculatePrice, getIngredients } from "../../utils/helpers";
import "./ListAllCocktails.css";

const ListAllCocktails = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("a");
  const [inputValue, setInputValue] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchTerm}`;
  const { data, loading, error } = useAxiosGet(url);
  const { addToCart } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchTerm(inputValue.trim());
    }
  };

  const handleAddToCart = (drink) => {
    const cartItem = {
      id: drink.idDrink,
      name: drink.strDrink,
      category: drink.strCategory,
      image: drink.strDrinkThumb,
      measure: drink.strMeasure1 || 'Standard',
      price: calculatePrice(drink.strDrink),
    };

    addToCart(cartItem);
    setToastMessage(`${drink.strDrink} ${t('cocktails.addedToCart')}`);
    setShowToast(true);
  };

  const calculatePrice = (name) => {
    return name.length * 50;
  };

  const getIngredients = (drink) => {
    const ingredients = [];
    for (let i = 1; i <= 15; i++) {
      const ingredient = drink[`strIngredient${i}`];
      if (ingredient) {
        ingredients.push(ingredient);
      }
    }
    return ingredients;
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="warning" />
        <p className="mt-3">{t('cocktails.loading')}</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          {t('cocktails.errorLoading')}
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-4 fw-bold">{t('cocktails.title')}</h1>

      <Form onSubmit={handleSearch} className="mb-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <InputGroup>
              <Form.Control
                type="text"
                placeholder={t('cocktails.searchPlaceholder')}
                value={inputValue}
                onChange={(e) =>
                  setInputValue(e.target.value.replace(/[^a-zA-Z\s]/, ""))
                }
                className="search-input"
              />
              <Button
                variant="warning"
                type="submit"
                disabled={!inputValue.trim()}
              >
                {t('cocktails.searchButton')}
              </Button>
            </InputGroup>
          </Col>
        </Row>
      </Form>

      {data?.drinks ? (
        <Row xs={1} md={2} lg={3} xl={4} className="g-4">
          {data.drinks.map((drink, index) => (
            <Col key={`${drink.idDrink}-${index}`}>
              <Card className="h-100 cocktail-card shadow-sm">
                <Card.Img
                  variant="top"
                  src={drink.strDrinkThumb}
                  alt={drink.strDrink}
                  className="cocktail-image"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title
                    className="fw-bold text-truncate"
                    title={drink.strDrink}
                  >
                    🍹 {drink.strDrink}
                  </Card.Title>

                  <Card.Text>
                    <div className="mb-2">
                      <strong>{t('cocktails.category')}:</strong>
                      <br />
                      <span className="text-muted">{drink.strCategory}</span>
                    </div>

                    <div className="mb-2">
                      <strong>{t('cocktails.ingredients')}:</strong>
                      <br />
                      <span className="text-muted">
                        {getIngredients(drink).slice(0, 3).join(", ")}
                        {getIngredients(drink).length > 3 && "..."}
                      </span>
                    </div>

                    {drink.strMeasure1 && (
                      <div className="mb-2">
                        <strong>{t('cocktails.quantity')}:</strong>
                        <br />
                        <span className="text-muted">{drink.strMeasure1}</span>
                      </div>
                    )}

                    <div className="mb-3">
                      <strong>{t('cocktails.price')}:</strong>
                      <br />
                      <span className="text-success fw-bold fs-5">
                        {calculatePrice(drink.strDrink)} {t('cocktails.currency')}
                      </span>
                    </div>
                  </Card.Text>

                  <Button
                    variant="warning"
                    className="mt-auto fw-bold"
                    onClick={() => handleAddToCart(drink)}
                  >
                    {t('cocktails.addToCart')}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Alert variant="info" className="text-center">
          <h4>{t('cocktails.noResults')}</h4>
          <p>{t('cocktails.noResultsDesc')}</p>
        </Alert>
      )}

      <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 9999 }}>
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          delay={3000}
          autohide
          bg="success"
        >
          <Toast.Header>
            <strong className="me-auto">{t('cocktails.success')}</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{toastMessage}</Toast.Body>
        </Toast>
      </div>
    </Container>
  );
};

export default ListAllCocktails;
