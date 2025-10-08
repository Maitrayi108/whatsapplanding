import { categories } from "../data/categories";
import { Link } from "react-router-dom";

function Categories() {
  return (
    <div className="categories-page">
      <h2>Our Categories</h2>
      <div className="category-grid">
        {categories.map((cat) => (
          <Link key={cat.id} to={`/categories/${cat.id}`} className="category-card">
            <div className="category-name">{cat.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;
