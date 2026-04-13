import Nav          from "@/components/Nav";
import Hero         from "@/components/Hero";
import About        from "@/components/About";
import Menu         from "@/components/Menu";
import WhyChooseUs  from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Gallery      from "@/components/Gallery";
import OrderCTA     from "@/components/OrderCTA";
import Footer       from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Menu />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <OrderCTA />
      <Footer />
    </main>
  );
}
