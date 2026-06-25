import styles from "./navbar.module.css";

import {Link} from "react-router-dom";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h2>CoolAir Service</h2>

      <ul>
        <li><Link to ="/">Home</Link></li>
        <li><Link to ="/services">Services</Link></li>
        <li><Link to ="/booking">Booking</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;