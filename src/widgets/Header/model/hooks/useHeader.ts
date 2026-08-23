import { useMemo } from 'react';

import { useAppSelector } from 'shared/store/utils';
import { userSelectors } from 'shared/store/slices/user';
import { cartSelectors } from 'shared/store/slices/cart';
import { useProducts } from 'shared/store/hooks/useProducts';
import { isLiked } from 'shared/utils';

export const useHeader = () => {
  const { products } = useProducts();

  const user = useAppSelector(userSelectors.getUser);
  const accessToken = useAppSelector(userSelectors.getAccessToken);
  const cartProducts = useAppSelector(cartSelectors.getCartProducts);

  const likeCount = useMemo(
    () =>
      products.filter((product) =>
        isLiked(product.likes, user?.id),
      ).length,
    [products, user?.id],
  );

  return {
    likeCount,
    cartCount: cartProducts.length,
    isAuthorized: Boolean(accessToken),
  };
};