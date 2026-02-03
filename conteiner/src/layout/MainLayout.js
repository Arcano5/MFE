import React from 'react';

/**
 * Layout principal da aplicação container.
 * Ele não contém lógica de negócio.
 * Apenas organiza visualmente os micros.
 */
export default function MainLayout({ children }) {
  return (
    <div style={{ padding: '20px' }}>
      <header>
        <h1>Sistema de Pedidos</h1>
        <hr />
      </header>

      <main>{children}</main>
    </div>
  );
}
