import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { OrderChart } from "./OrderChart";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders").then(({ data }) => setOrders(data));
  }, []);

  const data = {
    labels: orders.map((order, index) => `${order.name} #${index + 1}`),

    datasets: [
      {
        label: "Order price",
        data: orders.map((order) => Number(order.price)),
        backgroundColor: orders.map((order) =>
          order.mode === "buy"
            ? "rgba(76, 175, 80, 0.65)"
            : "rgba(245, 104, 52, 0.65)",
        ),
        borderColor: orders.map((order) =>
          order.mode === "buy" ? "rgb(76, 175, 80)" : "rgb(245, 104, 52)",
        ),
        borderWidth: 1,
        borderRadius: 3,
      },
    ],
  };

  if (orders.length > 0) {
    return (
      <div className="orders ">
        <h3 className="title">Orders ({orders.length})</h3>
        <div className="order-table mb-5">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Mode</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{new Date(order.createdAt).toLocaleString()}</td>
                  <td>{order.name}</td>
                  <td>{order.qty}</td>
                  <td>{Number(order.price).toFixed(2)}</td>
                  <td className={order.mode === "buy" ? "profit" : "loss"}>
                    {order.mode.toUpperCase()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="orders-chart">
          <OrderChart data={data} />
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders today</p>

        <Link to={"/"} className="btn">
          Get started
        </Link>
      </div>
    </div>
  );
};

export default Orders;
