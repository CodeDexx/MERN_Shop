import { useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import {
  useAddFavoriteMutation,
  useGetFavoritesQuery,
  useRemoveFavoriteMutation,
} from '../slices/usersApiSlice';

const FavoriteButton = ({ productId }) => {
  const { userInfo } = useSelector((state) => state.auth);
  const {
    data: favorites,
    isLoading: loadingFavorites,
    isFetching: fetchingFavorites,
    error,
  } = useGetFavoritesQuery(undefined, { skip: !userInfo });
  const [addFavorite, { isLoading: addingFavorite }] =
    useAddFavoriteMutation();
  const [removeFavorite, { isLoading: removingFavorite }] =
    useRemoveFavoriteMutation();

  const isFavorite = favorites?.some(
    (favorite) => favorite._id === productId
  );
  const isSaving = addingFavorite || removingFavorite;

  useEffect(() => {
    if (error) {
      toast.error(
        error?.data?.message || error.error || 'Unable to load favorites',
        { toastId: 'favorites-query-error' }
      );
    }
  }, [error]);

  const toggleFavorite = async () => {
    try {
      if (isFavorite) {
        await removeFavorite(productId).unwrap();
        toast.success('Removed from favorites');
      } else {
        await addFavorite(productId).unwrap();
        toast.success('Added to favorites');
      }
    } catch (err) {
      toast.error(err?.data?.message || err.error || 'Unable to update favorites');
    }
  };

  if (!userInfo) {
    return (
      <Button
        as={Link}
        to='/login'
        variant='outline-danger'
        size='sm'
        aria-label='Sign in to save this product to favorites'
      >
        <FaRegHeart /> Sign in to save
      </Button>
    );
  }

  return (
    <Button
      type='button'
      variant={isFavorite ? 'danger' : 'outline-danger'}
      size='sm'
      onClick={toggleFavorite}
      disabled={loadingFavorites || fetchingFavorites || isSaving}
      aria-pressed={Boolean(isFavorite)}
      aria-label={
        isFavorite ? 'Remove from favorites' : 'Add to favorites'
      }
    >
      {isFavorite ? <FaHeart /> : <FaRegHeart />}{' '}
      {isFavorite ? 'Remove favorite' : 'Add to favorites'}
    </Button>
  );
};

export default FavoriteButton;
