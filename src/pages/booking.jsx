import BookingForm from "../components/BookingForm";
import styles from "./Booking.module.css";

function Booking() {
  return (
    <>
      <h1 className={styles.h1}>Book Your Service</h1>
      <BookingForm />
    </>
  );
}

export default Booking;