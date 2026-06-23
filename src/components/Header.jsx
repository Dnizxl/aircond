import styles from "./header.module.css";

function Header() {
  return (
    <section className={styles.header}>

      <h1>
        Professional Aircond Service
      </h1>

      <p>
        Fast, Reliable & Affordable
      </p>

      <button>
        Book Now
      </button>

    </section>
  );
}

export default Header;