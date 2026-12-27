import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NavBar from "./components/nav";
import Main from "./components/maincontent";
import Footer from "./components/footer";
import { fetchAPI } from "./api";

function App() {
  const [currentTab, setCurrentTab] = useState();
  const user = JSON.parse(localStorage.getItem("user"));
  let isAuthenticated = user?.email ? true : false;

  console.log({ currentTab });

  useEffect(() => {
    const validateToken = async () => {
      const token = JSON.parse(localStorage.getItem("authToken"));
      try {
        if (token) {
          const res = await fetchAPI("/validate-token", "GET");
          if (res.message !== "Valid token") {
            clearLocalStorage();
            toast.error("Invalid or expired token");
          }
        } else {
          clearLocalStorage();
        }
      } catch (err) {
        clearLocalStorage();
        // toast.error("Something went wrong, Please check the server connection");
      }
    };
    validateToken();
  }, []);

  function clearLocalStorage() {
    localStorage.clear();
    setCurrentTab("/");
  }

  return (
    <div className="App">
      <Router>
        <NavBar
          setCurrentTab={setCurrentTab}
          currentTab={currentTab}
          isAuthenticated={isAuthenticated}
        />
        <Main setCurrentTab={setCurrentTab} isAuthenticated={isAuthenticated} />
        <Footer />
      </Router>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
}

export default App;
