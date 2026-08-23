import { LikeButton } from 'shared/ui/LikeButton';

import { useProductLike } from '../model/hooks/useProductLike';
import React from 'react';

type TProductLikeButtonProps = {
  product: Product;
};

export const ProductLikeButton = React.memo(({
  product,
}: TProductLikeButtonProps) => {
  const { isLike, toggleLike } = useProductLike(product);

  return (
    <LikeButton
      isLike={isLike}
      onClick={toggleLike}
    />
  );
});

ProductLikeButton.displayName = 'ProductLikeButton'