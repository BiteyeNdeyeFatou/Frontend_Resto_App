import { Link } from "react-router-dom";
import {
  BsCart3,
  BsFillGrid1X2Fill,
  BsFillArchiveFill,
  BsFillGrid3X3GapFill,
  BsPeopleFill,
  BsListCheck,
  BsGeoAlt,
  BsFillGearFill,
} from "react-icons/bs";
import "./Sidebar.css";

function Sidebar({ openSidebarToggle }) {
  return (
    <aside id="sidebar" className={openSidebarToggle ? "sidebar-responsive" : ""}>
      <div className="sidebar-title">
        <div className="sidebar-brand">
          <BsCart3 className="icon_header" /> IsepRestorant
        </div>
        <span className="icon close_icon">X</span>
      </div>

      <ul className="sidebar-list">
        <li className="sidebar-list-item">
          <Link to="/dashboard">
            <BsFillGrid1X2Fill className="icon" /> Table de Bord
          </Link>
        </li>

        <li className="sidebar-list-item">
          <Link to="/products-menus">
            <BsFillArchiveFill className="icon" /> Produits-Menus
          </Link>
        </li>

        <li className="sidebar-list-item">
          <Link to="/orders">
            <BsFillGrid3X3GapFill className="icon" /> Commandes
          </Link>
        </li>

        <li className="sidebar-list-item">
          <Link to="/reservations">
            <BsPeopleFill className="icon" /> Réservations
          </Link>
        </li>

        <li className="sidebar-list-item">
          <Link to="/categories">
            <BsListCheck className="icon" /> Catégories
          </Link>
        </li>

        <li className="sidebar-list-item">
          <Link to="/localisation">
            <BsGeoAlt className="icon" /> Localisation
          </Link>
        </li>

        <li className="sidebar-list-item">
          <Link to="/profile">
            <BsFillGearFill className="icon" /> Profile
          </Link>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
