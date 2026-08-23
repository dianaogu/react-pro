import React, { useCallback, useRef, useState } from 'react';
import classNames from 'classnames';

import { ReactComponent as TrashIcon } from 'shared/assets/icons/trash.svg';
import { Modal } from 'shared/ui/Modal';

import { useDeleteCartProduct } from '../model/useDeleteCartProduct';

type DeleteCartProductButtonProps = {
  productId: string;
  className?: string;
};

export const DeleteCartProductButton = React.memo(({
  productId,
  className,
}: DeleteCartProductButtonProps) => {
  const { handleDelete } = useDeleteCartProduct(productId);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    handleDelete();
    setIsModalOpen(false);
  }, [handleDelete]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={classNames(className)}
        aria-label="Удалить товар из корзины"
        onClick={handleOpenModal}
      >
        <TrashIcon />
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        triggerRef={triggerRef}
      >
        <h2>Удаление товара</h2>

        <p>
          Вы уверены, что хотите удалить товар из корзины?
        </p>

        <div>
          <button
            type="button"
            onClick={handleCloseModal}
            style={{ marginRight: '12px' }}
          >
            Отмена
          </button>

          <button
            type="button"
            onClick={handleConfirmDelete}
          >
            Удалить
          </button>
        </div>
      </Modal >
    </>
  );
});