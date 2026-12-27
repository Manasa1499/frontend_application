import { useEffect, useState } from "react";
import "../index.css";
import { fetchAPI } from "../../../api";
import { toast } from "react-toastify";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  console.log({ products  });
  

  useEffect(() => {
    getProductData();
  }, []);

  const getProductData = () => {
    try {
      fetchAPI("/products", "GET").then((resp) => {
        setProducts(resp);
      });
    } catch (err) {
      toast.error("Something went wrong, Please check the server connection");
    }
  };

  const deleteProduct = async (id) => {
    try {
      fetchAPI(`/deleteProduct/${id}`, "Delete").then(() => {
        toast.success("Product deleted successfully!");
        getProductData();
      });
    } catch (err) {
      toast.error("Something went wrong, Please check the server connection");
    }
  };

  const handleSearch = (event) => {
    const key = event.target.value;
    if (key) {
      try {
        fetchAPI(`/search/${key}`, "GET").then((resp) => {
          setProducts(resp);
        });
      } catch (err) {
        toast.error("Something went wrong, Please check the server connection");
      }
    } else {
      getProductData();
    }
  };

  return (
    <div className="productList">
      <h2>Product List</h2>

      <>
        <input
          onChange={handleSearch}
          className="searchInput"
          type="text"
          placeholder="Search Product"
        />
        <ul style={{ fontWeight: 800 }}>
          <li>S. NO.</li>
          <li>Name</li>
          <li>Price</li>
          <li>Category</li>
          <li>Company</li>
          <li>Operation</li>
        </ul>

        {products.length > 0 ? (
          <>
            {products.map((product, index) => (
              <ul key={product.id}>
                <li>{index + 1}</li>
                <li>{product.name}</li>
                <li>{product.price}</li>
                <li>{product.category}</li>
                <li>{product.company}</li>
                <li>
                  <button onClick={() => deleteProduct(product._id)}>
                    Delete
                  </button>
                  <a
                    style={{
                      padding: "10px",
                      textDecoration: "None",
                      fontWeight: "500",
                    }}
                    href={"/updateproduct/" + product._id}
                  >
                    Update
                  </a>
                </li>
              </ul>
            ))}
          </>
        ) : (
          <div
            style={{
              display: "inline-block",
              width: "500px",
              marginTop: "50px",
            }}
          >
            No products found. Navigate to the 'Add Product' tab to create a new
            one.
          </div>
        )}
      </>
    </div>
  );
};

export default ProductList;
