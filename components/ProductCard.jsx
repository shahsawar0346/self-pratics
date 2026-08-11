import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <div className="product-info">
        <h3>{product.title}</h3>

        <p>{product.description.slice(0, 80)}...</p>

        <div className="product-bottom">
          <strong>${product.price}</strong>

          <span>⭐ {product.rating}</span>
        </div>

        <Link to={`/products/${product.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;