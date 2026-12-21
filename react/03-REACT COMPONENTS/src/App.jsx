import Header from './components/Header';
import Footer from './components/Footer';
import Product from './components/productcard';

function App() {
  return (
    <>
      <Header />
      <Product name="laptop" price="1,00,000" brand="asus"/>
      <Footer />
    </>
  );
}

export default App;

