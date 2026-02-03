import React from 'react';
import { dishes } from '../data/dishes';
import DishItem from './DishItem';

export default function DishList() {
  return (
    <ul>
      {dishes.map(dish => (
        <DishItem key={dish.id} dish={dish} />
      ))}
    </ul>
  );
}
