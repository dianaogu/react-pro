import { CartAmountProps } from './types';

export const useCartAmount = ({ products }: CartAmountProps) => {
	const allPrice = products.reduce(
		(acc, product) => acc + product.price * product.count,
		0
	);

	const allDiscount = products.reduce(
		(acc, product) => acc + product.discount * product.count,
		0
	);

	const totalPrice = allPrice - allDiscount;

	const handleSubmitCart = () => {
		const order = products.map(({ id, count }) => ({ id, count }));

		console.log('Отправка заказа на сервер:', JSON.stringify(order, null, 2));
	};

	return {
		allPrice,
		allDiscount,
		totalPrice,
		handleSubmitCart,
	};
};
