import s from './Header.module.css';
import { Link } from 'react-router-dom';
import { FavoriteIcon } from 'shared/ui/icons/FavoriteIcon';
import { CartIcon } from 'shared/ui/icons/CartIcon';
import { UserIcon } from 'shared/ui/icons/UserIcon';
import { useHeader } from '../model/hooks/useHeader';


export const HeaderActions = () => {
  const {
    likeCount,
    cartCount,
    isAuthorized,
  } = useHeader();

  return (
    <div className={s['header__icons-menu']}>
      <Link
        className={s['header__favorites-link']}
        to="/favorites"
      >
        <FavoriteIcon />

        <span className={s['header__icon-bubble']}>
          {likeCount}
        </span>
      </Link>

      <Link
        className={s['header__favorites-link']}
        to="/cart"
      >
        <CartIcon />

        <span className={s['header__icon-bubble']}>
          {cartCount}
        </span>
      </Link>

      {isAuthorized && (
        <Link
          className={s['header__icons-menu-item']}
          to="/profile"
        >
          <UserIcon />
        </Link>
      )}
    </div>
  );
};