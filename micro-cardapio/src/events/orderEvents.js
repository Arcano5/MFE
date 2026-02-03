const ORDER_ADD_EVENT = 'order:add';

export function emitAddToOrder(dish) {
  window.dispatchEvent(
    new CustomEvent(ORDER_ADD_EVENT, { detail: dish })
  );
}
