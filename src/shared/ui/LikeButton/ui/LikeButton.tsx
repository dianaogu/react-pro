import classNames from 'classnames';

import { ReactComponent as LikeSvg } from '../../../assets/icons/like.svg';

import s from './LikeButton.module.css';

type TLikeButtonProps = {
  isLike: boolean;
  onClick: () => void;
};

export const LikeButton = ({
  isLike,
  onClick,
}: TLikeButtonProps) => {
  return (
    <button
      className={classNames(s['card__favorite'], {
        [s['card__favorite_is-active']]: isLike,
      })}
      onClick={onClick}
    >
      <LikeSvg />
    </button>
  );
};
