import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import {
  getProducts,
  searchProducts,
  getProductsByCategory,
  getCategories,
} from "../api/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts(20, 0);

      setProducts(data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const value = e.target.value;

    setSearch(value);

    if (!value.trim()) {
      loadProducts();
      return;
    }

    try {
      setLoading(true);

      const data = await searchProducts(value);

      setProducts(data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategory = async (e) => {
    const value = e.target.value;

    setCategory(value);

    if (!value) {
      loadProducts();
      return;
    }

    try {
      setLoading(true);

      const data = await getProductsByCategory(value);

      setProducts(data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="products-page">

      <h1>Our Products</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={handleSearch}
      />

      {/* Category */}
      <select value={category} onChange={handleCategory}>
        <option value="">All Categories</option>

        {categories.map((cat) => (
          <option
            key={cat.slug}
            value={cat.slug}
          >
            {cat.name}
          </option>
        ))}
      </select>

      {/* Products */}

      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default Products;