import styles from "./BookingForm.module.css";

function BookingForm() {
  return (
    <div className={styles.container}>
      <h2>Book Aircond Service</h2>

      <form className={styles.form}>
        <input
          type="text"
          placeholder="Full Name"
          className={styles.input}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className={styles.input}
        />

        <input
          type="text"
          placeholder="Address"
          className={styles.input}
        />

        <select className={styles.input}>
          <option>Select Service</option>
          <option>Aircond Cleaning</option>
          <option>Chemical Wash</option>
          <option>Gas Top Up</option>
          <option>Repair Service</option>
        </select>

        <button type="submit" className={styles.button}>
          Book Now
        </button>
      </form>
    </div>
  );
}

export default BookingForm;