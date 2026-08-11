import { useEffect, useState } from "react";
import { getCart } from "../api/api";

function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      // Example cart
      const data = await getCart(1);

      setCart(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading cart...</h2>;
  }

  return (
    <div>

      <h1>Shopping Cart</h1>

      {cart?.products?.map((item) => (
        <div key={item.id}>

          <img
            src={item.thumbnail}
            width="100"
            alt={item.title}
          />

          <h3>{item.title}</h3>

          <p>
            Quantity: {item.quantity}
          </p>

          <p>
            Price: ${item.price}
          </p>

          <p>
            Total: ${item.total}
          </p>

        </div>
      ))}

      <h2>
        Total: ${cart?.total}
      </h2>

    </div>
  );
}

export default Cart;