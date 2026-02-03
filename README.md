# Micro Frontends - Sistema de Pedidos

Este repositório demonstra uma arquitetura baseada em Micro Frontends
utilizando Webpack Module Federation.

## Estrutura

- container/
  Aplicação principal responsável por orquestrar os micros.

- micro-cardapio/
  Micro frontend responsável pelo catálogo de pratos.

- micro-pedido/
  Micro frontend responsável pelo gerenciamento do pedido.

## Comunicação entre Micros

A comunicação ocorre por meio de eventos globais (`CustomEvent`),
evitando acoplamento direto entre os micros.

## Como rodar o projeto

Cada aplicação deve ser iniciada separadamente.

### Micro Cardápio
```bash
cd micro-cardapio
npm install
npm start

### Micro Pedido
```bash
cd micro-pedido
npm install
npm start

### Container
```bash
cd container
npm install
npm start
