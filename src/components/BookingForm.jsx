import styles from "./BookingForm.module.css";
import { useState} from "react";

function BookingForm() {
  const [loading, setLoading] = useState(false);
  const[errors,setErrors]=useState({});
  const validateForm = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.phone) newErrors.phone = "Phone number is required";
    if (!form.address) newErrors.address = "Address is required";
    if (!form.service) newErrors.service = "Service is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [form, setForm] = useState({name: "", phone: "", address: "", service: ""});
  const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay

  if (!validateForm()) {
    alert("Please fill in all fields.");
    setLoading(false);
    return;
  }

  alert(
    `Booking submitted for ${form.name} service ${form.service}`
  );
};

  
  return (
    <div className={styles.container}>
      <h2>Book Aircond Service</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          className={styles.input}
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}

        <input
          type="tel"
          placeholder="Phone Number"
          className={styles.input}
          value={form.phone}
          onChange={(e) => setForm({...form, phone: e.target.value})}
        />
        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
        <input
          type="text"
          placeholder="Address"
          className={styles.input}
          value={form.address}
          onChange={(e) => setForm({...form, address: e.target.value})}
        />
        {errors.address && <span className={styles.error}>{errors.address}</span>}

        <select className={styles.input} value={form.service} onChange={(e) => setForm({...form, service: e.target.value})}>
          <option value="">Select Service</option>
          <option>Aircond Cleaning</option>
          <option>Chemical Wash</option>
          <option>Gas Top Up</option>
          <option>Repair Service</option>
        </select>

        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? "Booking..." : "Book Now"}
        </button>
      </form>
    </div>
  );
}

export default BookingForm;