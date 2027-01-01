import "./Categories.css";

function Categories({ selectedCategory, setSelectedCategory }) {

  const categories = [
    "All",
    "Mobiles",
    "Laptops",
    "Men's Clothing",
    "Women's Clothing",
    "Shoes",
    "Beauty",
    "Watches",
    "Bags",
    "Home & Kitchen",
    "Electronics"
  ];


  return (
    <div className="categories">

      {
        categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category 
              ? "active" 
              : ""
            }

            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))
      }

    </div>
  );
}

export default Categories;