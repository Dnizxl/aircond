import { useState } from "react";

function BookingForm() {
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    service_type: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form>
      <input
        type="text"
        name="customer_name"
        placeholder="Nama Pelanggan"
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="No Telefon"
        onChange={handleChange}
      />

      <select
        name="service_type"
        onChange={handleChange}
      >
        <option>Servis Biasa</option>
        <option>Chemical Wash</option>
        <option>Repair</option>
      </select>

      <button>Tempah</button>
    </form>
  );
}

export default BookingForm;