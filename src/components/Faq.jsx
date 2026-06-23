import styles from "./Faq.module.css";

function FAQ() {
  const faqs = [
    {
      question: "How often should I service my air conditioner?",
      answer: "We recommend servicing your air conditioner every 3 to 6 months for optimal performance."
    },
    {
      question: "What is included in aircond cleaning?",
      answer: "Aircond cleaning includes cleaning the filters, evaporator coil, and checking the overall system condition."
    },
    {
      question: "How long does a service take?",
      answer: "A standard aircond service usually takes between 30 to 60 minutes per unit."
    },
    {
      question: "Do you provide a warranty?",
      answer: "Yes, we provide a service warranty depending on the type of service performed."
    }
  ];

  return (
    <section className={styles.faq}>
      <h2>Frequently Asked Questions</h2>

      <div className={styles.faqContainer}>
        {faqs.map((faq, index) => (
          <div key={index} className={styles.faqItem}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;