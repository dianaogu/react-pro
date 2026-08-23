import { useDispatch } from 'react-redux';
import { cartActions } from 'shared/store/slices/cart';

export const useDeleteCartProduct = (productId: string) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(cartActions.deleteCartProduct(productId));
  };

  return {
    handleDelete,
  };
};