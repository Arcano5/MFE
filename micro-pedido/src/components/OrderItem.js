import React from 'react';

/**
 * Componente responsável por renderizar
 * um item individual do pedido.
 */
export default function OrderItem({ item }) {
  return <li>{item.name}</li>;
}
