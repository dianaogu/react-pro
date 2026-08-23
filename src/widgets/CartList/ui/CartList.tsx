import { CartItem } from './CartItem';
import s from './CartList.module.css';
import classNames from 'classnames';

type CartListProps = {
	products: CartProduct[];
};
export const CartList = ({ products }: CartListProps) => {
	return (
		<div className={classNames(s['cart-list'])}>
			{products.map((p) => (
				<CartItem
					key={p.id}
					id={p.id}
					name={p.name}
					images={p.images}
					price={p.price}
					discount={p.discount}
				/>
			))}
		</div>
	);
};
