import React, { Suspense } from 'react';

const Cardapio = React.lazy(() => import('cardapio/App'));
const Pedido = React.lazy(() => import('pedido/App'));

export default function App() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <h1>Aplicação Container</h1>
      <Cardapio />
      <Pedido />
    </Suspense>
  );
}
