import React from "react";

export default function OrderCard( { orders, onUpdate } ) {

  return (
    <>
    {orders.map((order) =>
      <div className="order">
        <div>
          <h4>{order.product}</h4>
          <small>${order.price.toFixed(2)}</small>
        </div>

        <div className="order-quantity">
          <div className="order-button" onClick={() => onUpdate(order.product, -1)} style={{backgroundColor: order.quantity > 0 ? '#9cc54b' : '#bfbfbf'}}>-</div>
          <h4>{order.quantity}</h4>
          <div className="order-button" onClick={() => onUpdate(order.product, 1)}>+</div>
        </div>
      </div>
    )}
    </>
  );
}
