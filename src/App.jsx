import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import BookingForm from "./components/BookingForm.jsx";
import Contact from "./components/Contact.jsx";
import PriceList from "./components/PriceList.jsx";
import Faq from "./components/Faq.jsx";



function App() {


  return (
    <>
      <Navbar />
      <Header />
      <PriceList />
      <BookingForm />
      <Faq /> 
      <Contact />
      <Footer />
    </>
  );
}

export default App; 