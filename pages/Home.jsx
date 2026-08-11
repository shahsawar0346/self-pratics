import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <h1>Welcome to Our Store</h1>

      <p>
        Find the best products at the best prices.
      </p>

      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis aut iste magni perspiciatis omnis obcaecati dolorum harum quis delectus! Molestiae expedita qui natus temporibus, alias repellendus assumenda voluptatum accusamus blanditiis.</p>

      <Link to="/products">
        Shop Now
      </Link>

    </div>
  );
}

export default Home;