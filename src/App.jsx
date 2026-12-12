import { BrowserRouter as Router } from "react-router-dom";



import Navbar from "./components/Navbar.jsx";
import Main from "./components/Main";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Navbar />
      <Main />
      <Footer />
    </Router>
  );
}

export default App;
