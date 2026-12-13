// import { useState } from "react";
// import type { Category } from "./data/Products";
// import Header from "./components/Header";
// import Hero from "./components/Hero";
// import StockCategories from "./components/stockcategory";
// // import TrustedBrands from "./components/trustedBrands";
// // import ProductsSection from "./components/productSection";
// import WhyChooseUs from "./components/whyChooseUs";
// import ServiceQuote from "./components/serviceQoute";
// import HowItWorks from "./components/howItWorks";
// import DeliveryCalculator from "./components/deliveryCal";
// import YardLocation from "./components/yardLocation";
// // import QuoteDrawer from "./components/QuoteDrawer";
// import WhatsAppFloat from "./components/WhatsAppFloat";
// // import QuoteProvider from "./components/quoteProvider";
// import Faq from "./components/faq";
// import Footer from "./components/footer";
// import FooterCta from "./components/footerCta";
// import OurStory from "./components/ourStory";
// import Testimonials from "./components/testimonial";

// export default function App() {
//   const [category, setCategory] = useState<Category | "All">("All");

//   return (
//     <>
//     {/* // <QuoteProvider> */}
//       <Header />
//       <main>
//         <Hero />
//         <StockCategories onPick={setCategory} />
//         <OurStory/>
//         {/* <TrustedBrands /> */}
//         {/* <ProductsSection category={category} onCategory={setCategory} /> */}
//         <WhyChooseUs />
//         <ServiceQuote />
//         <HowItWorks />
//         <DeliveryCalculator />
//         <Testimonials/>
//         <YardLocation />
//         <Faq />
//         <FooterCta />
//       </main>
//       <Footer />
//       {/* <QuoteDrawer /> */}
//       <WhatsAppFloat />
//     {/* // </QuoteProvider> */}
//     </>
//   );
// }

import Header from "./components/Header";
import Hero from "./components/Hero";
import StockCategories from "./components/stockcategory";
import WhyChooseUs from "./components/whyChooseUs";
import OurStory from "./components/ourStory";
import HowItWorks from "./components/howItWorks";
import Testimonials from "./components/testimonial";
import ServiceQuote from "./components/serviceQoute";
import YardLocation from "./components/yardLocation";
import Faq from "./components/faq";
import FooterCta from "./components/footerCta";
import Footer from "./components/footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { useReveal } from "./hooks/reveal";
import TrustedBrands from "./components/trustedBrands";
import ScrollStatement from "./components/scroll";
export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ScrollStatement/>
        <StockCategories />
        <TrustedBrands/>
        <WhyChooseUs />
        <OurStory />
        <HowItWorks />
        <Testimonials />
        <ServiceQuote />
        <YardLocation />
        <Faq />
        <FooterCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}