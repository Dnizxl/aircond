import styles from "./pricelist.module.css";

function PriceList() {
  const services = [
    {
    service: "Air Conditioner Installation",
    price: "RM 300 - RM 500",
  },
   {
    service: "Air Conditioner Repair",
    price: "RM 200 - RM 400",
  },
  {
    service: "Air Conditioner Maintenance",
    price: "RM 150 - RM 300",
  },
  { service: "Air Conditioner Cleaning",
    price: "RM 100 - RM 200",
  },
  { service: "Air Conditioner Gas Refill",
    price: "RM 80 - RM 150",
  },
  { service: "Air Conditioner Parts Replacement",
    price: "RM 50 - RM 300",
  },
  { service: "Air Conditioner Leak Repair",
    price: "RM 150 - RM 300",
  },
  { service: "Air Conditioner Thermostat Replacement",
    price: "RM 100 - RM 200",
  }
];

return (
    <section className={styles.pricelist}>
      <h2>Our Price List</h2>

      <div className={styles.cards}>
        {services.map((item, index) => (
          <div key={index} className={styles.card}>
            <h3>{item.service}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PriceList;