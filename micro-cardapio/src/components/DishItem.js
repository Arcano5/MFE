import React from 'react';
import { emitAddToOrder } from '../events/orderEvents';

export default function DishItem({ dish }) {
  return (
    <li>
      <strong>{dish.name}</strong> — {dish.description}
      <button onClick={() => emitAddToOrder(dish)}>
        Adicionar ao pedido
      </button>
    </li>
  );
}
