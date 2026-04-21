import logo from "../assets/react-logo.png";
import "../components/Header.css";

function Header() {
  return (
    <header className="header">
      <img src={logo} width={50} />
      <nav className="nav">
          <li>Home</li>
          <li>Products</li>
          <li>Contact</li>
      </nav>
    </header>
  );
}

export default Header;
