import classNames from 'classnames';
import s from './ReviewList.module.css';
import { Rating } from '../../../shared/ui/Rating';
import { ReviewForm } from 'entities/ReviewForm/ReviewForm';

type ReviewListProps = {
	productReviews: Review[];
	productName: string;
};
export const ReviewList = ({ productReviews, productName }: ReviewListProps) => {
	return (
		<div className={classNames(s['product__reviews'])}>
			{productReviews.map((review) => (
				<div className={s['review']} key={review.id}>
					<div className={s['review__header']}>
						<div className={s['review__name']}>{review.user.name}</div>
						<div className={s['review__date']}>
							{new Date(review.createdAt).toLocaleDateString('ru-RU')}
						</div>
					</div>
					<Rating rating={review.rating} />
					<p className={s['review__text']}>{review.text}</p>
				</div>
			))}

			<h2>Отзыв о товаре {productName}</h2>
			<ReviewForm />
		</div>
	);
};
