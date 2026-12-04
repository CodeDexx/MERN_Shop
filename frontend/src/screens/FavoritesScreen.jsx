import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Meta from '../components/Meta';
import Product from '../components/Product';
import { useGetFavoritesQuery } from '../slices/usersApiSlice';

const FavoritesScreen = () => {
  const { data: favorites, isLoading, error } = useGetFavoritesQuery();
  const products = favorites?.filter(Boolean) || [];

  return (
    <>
      <Meta title='My Favorites' />
      <h1>My Favorites</h1>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>
          {error?.data?.message || error.error}
        </Message>
      ) : products.length === 0 ? (
        <Message>
          You have not saved any favorites yet. <Link to='/'>Browse products</Link>
        </Message>
      ) : (
        <Row>
          {products.map((product) => (
            <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
              <Product product={product} />
            </Col>
          ))}
        </Row>
      )}
    </>
  );
};

export default FavoritesScreen;
