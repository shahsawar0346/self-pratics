import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/api";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await getProduct(id);

      setProduct(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="product-details">

      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <div>
        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <h2>${product.price}</h2>

        <p>
          Rating: ⭐ {product.rating}
        </p>

        <p>
          Stock: {product.stock}
        </p>

        <p>
          Brand: {product.brand}
        </p>

        <button>
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;