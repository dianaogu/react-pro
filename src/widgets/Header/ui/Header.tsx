import s from './Header.module.css';
import classNames from 'classnames';
import { Logo } from 'shared/ui/Logo';
import { SearchProducts } from 'features/SearchProducts/ui/SearchProducts';

import { HeaderActions } from './HeaderActions';

export const Header = () => {
  return (
    <header className={s.header}>
      <div className={classNames('container', s.header__wrapper)}>
        <Logo />

        <SearchProducts />

        <HeaderActions />
      </div>
    </header>
  );
};