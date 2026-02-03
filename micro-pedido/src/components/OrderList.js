import React from 'react';
import OrderItem from './OrderItem';

export default function OrderList({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <OrderItem key={index} item={item} />
      ))}
    </ul>
  );
}
