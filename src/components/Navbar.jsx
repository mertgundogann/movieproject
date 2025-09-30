import { NavLink } from "react-router";
import '../css/Navbar.css'
function Navbar() {
  return (
    <nav className="navBar">
      
        <NavLink to="/">Anasayfa</NavLink>
        <NavLink to="/diziler">Diziler</NavLink>
        <NavLink to="/filmler">Filmler</NavLink>
        <NavLink to="/favoriler">Favoriler</NavLink>
        
        
        
    </nav>
  );
}

export default Navbar;