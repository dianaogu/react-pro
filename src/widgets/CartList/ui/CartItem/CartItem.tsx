import { Link } from 'react-router-dom';
import classNames from 'classnames';

import s from './CartItem.module.css';

import { CartCounter } from 'features/CartCounter';
import { DeleteCartProductButton } from 'features/CartDelete/ui/DeleteCartProductButton';
import React from 'react';

export type CartItemProps = {
  id: string;
  name: string;
  images: string;
  price: number;
  discount: number;
};

export const CartItem = React.memo((product: CartItemProps) => {
  const { id, name, images, price, discount } = product;

  return (
    <div className={classNames(s['cart-item'])}>
      <div className={classNames(s['cart-item__desc'])}>
        <img
          src={images}
          alt={name}
          className={classNames(s['cart-item__image'])}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '20px',
              flexGrow: 1,
            }}
          >
            <Link
              className={classNames(s['cart-item__title'])}
              to={`/products/${id}`}
            >
              <h2>{name}</h2>
            </Link>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <CartCounter productId={id} />

              <div className={classNames(s['cart-item__price'])}>
                <div
                  className={classNames(
                    s['price-big'],
                    s['price-wrap']
                  )}
                >
                  <span
                    className={classNames(
                      s['price_old'],
                      s['price_right']
                    )}
                  >
                    {price}
                  </span>

                  <span
                    className={classNames(
                      s['price_discount'],
                      s['price']
                    )}
                  >
                    {price - discount}
                  </span>
                </div>
              </div>
            </div>

            <DeleteCartProductButton
              productId={id}
              className={s['cart-item__bnt-trash']}
            />
          </div>
        </div>
      </div>
    </div>
  );
});