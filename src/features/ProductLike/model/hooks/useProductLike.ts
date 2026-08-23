import { toast } from 'react-toastify';
import { useAppSelector } from 'shared/store/utils';
import { userSelectors } from 'shared/store/slices/user';
import {
    useSetLikeProductMutation,
    useDeleteLikeProductMutation,
    IErrorResponse,
} from 'shared/store/api/productsApi';
import { startTransition, useOptimistic, useState } from 'react';


export const useProductLike = (product: Product) => {
    const accessToken = useAppSelector(userSelectors.getAccessToken);
    const user = useAppSelector(userSelectors.getUser);

    const [setLike] = useSetLikeProductMutation();
    const [deleteLike] = useDeleteLikeProductMutation();

    const serverIsLike = product.likes.some(
        (like) => like.userId === user?.id,
    );

    const [isLike, setIsLike] = useState(serverIsLike);

    const [optimisticIsLike, setOptimisticIsLike] =
        useOptimistic(isLike);

    const toggleLike = () => {
        if (!accessToken) {
            toast.warning('Вы не авторизованы');
            return;
        }

        startTransition(async () => {
            const nextLike = !isLike;

            setOptimisticIsLike(nextLike);

            try {
                if (isLike) {
                    await deleteLike({
                        id: String(product.id),
                    }).unwrap();
                } else {
                    await setLike({
                        id: String(product.id),
                    }).unwrap();
                }

                startTransition(() => {
                    setIsLike(nextLike);
                });
            } catch (error) {
                const err = error as IErrorResponse;
                toast.error(err.data?.message ?? 'Ошибка');
            }
        });
    };

    return {
        isLike: optimisticIsLike,
        toggleLike,
    };
};