import Hero from "./components/homepage/Hero";
import NewArrivals from "./components/homepage/NewArrivals";
import Subscribe from "./components/homepage/Subscribe";
import WhyShopWithUs from "./components/homepage/WhyShopWithUs";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyShopWithUs />
      <NewArrivals />
      <Subscribe />
    </main>
  );
}