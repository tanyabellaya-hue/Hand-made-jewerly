import Hero from './components/Hero';
import Advantages from './components/Advantages';
import Categories from './components/Categories';
import Gallery from './components/Gallery';
import HandmadeDifference from './components/HandmadeDifference';
import Testimonials from './components/Testimonials';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-linen text-walnut font-sans selection:bg-clay/20 selection:text-walnut">
      <Hero />
      <Advantages />
      <Categories />
      <Gallery />
      <HandmadeDifference />
      <Testimonials />
      <OrderForm />
      <Footer />
    </div>
  );
}
