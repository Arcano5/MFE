import React from 'react';
import { useOrder } from './hooks/useOrder';
import OrderList from './components/OrderList';

export default function App() {
  const items = useOrder();

  return (
    <div>
      <h2>Pedido</h2>
      <OrderList items={items} />
    </div>
  );
}
