const ORDER_ADD_EVENT = 'order:add';

export function onAddToOrder(callback) {
  window.addEventListener(ORDER_ADD_EVENT, callback);
  return () => window.removeEventListener(ORDER_ADD_EVENT, callback);
}
