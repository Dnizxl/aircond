import styles from "./navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h2>CoolAir Service</h2>

      <ul>
        <li>Home</li>
        <li>Services</li>
        <li>Booking</li>
      </ul>
    </nav>
  );
}

export default Navbar;