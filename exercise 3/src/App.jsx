import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);     // used to add to order
  
  function CalulateTotal(){
    let total=0
    for(let item of orders){
      total += item.price * item.quantity;
    }
    return total;
  }

  function handleUpdate(id , change){
    const newOrders = orders.map((order) => {
      if(order.product === id && order.quantity >=0){
        const newQuantity = order.quantity + +change;

        console.log(newQuantity);
        
        if(newQuantity >= 0){
          return {
            ...order,
            quantity: newQuantity
          }
        }
      }
      return order;
    });
    setOrders(newOrders);
  }

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        <OrderCard orders={orders} onUpdate={handleUpdate}></OrderCard>
      </div>

      <CheckoutButton total={ CalulateTotal() }></CheckoutButton>
    </>
  );
}
