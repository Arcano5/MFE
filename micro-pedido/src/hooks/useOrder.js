import { useEffect, useState } from 'react';
import { onAddToOrder } from '../events/orderEvents';

export function useOrder() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const unsubscribe = onAddToOrder(event => {
      setItems(prev => [...prev, event.detail]);
    });

    return unsubscribe;
  }, []);

  return items;
}
