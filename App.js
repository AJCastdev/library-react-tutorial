import Landing from "./components/Landing";
import Nav from "./components/Nav";
import Books from "./pages/Books";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from "./pages/Home";
import { books } from "./data"
import BookInfo from "./pages/BookInfo.jsx";

function App() {
  return (
    <Router>
    <div className="App">
      <Nav />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books" element={<Books books={books} />} />
            {/* {<Route path="/books" element={() =><Books books={books}
            />} />} */}
            {/* <Route path="/books:id" element={<BookInfo books={books} 
            addToCart={addToCart} cart={cart} />} /> */}
            {/* {<Route path="/cart" element={<Cart books={books} cart={cart}
           changeQuantity={changeQuantity} />} />} */}
            </Routes>
      
      <Footer />
    </div>
    </Router>
  );
}

export default App;
