

// import { heroData, AIFeature, testimonialsData, pricingData } from "../data/Data.js";
// import Hero from "../pages/Hero.jsx";
// import Features from "../pages/Features.jsx";
// import UseCases from "../pages/UseCases.jsx";
// import { useLocation } from "react-router-dom";
// import { useEffect } from "react";
// import Pricing from "../pages/Pricing.jsx";
// import Testimonials from "../pages/Testimonials.jsx";


// const Dashbord = () => {

//   const location = useLocation();

//   useEffect(() => {
//     if (location.state?.scrollTo) {
//       setTimeout(() => {
//         const section = document.getElementById(location.state.scrollTo);
//         if (section) {
//           section.scrollIntoView({ behavior: "smooth" });
//         }
//       }, 100);
//     }
//   }, [location]);

//   return (
//     <div>
//       <section id="home">
//         <Hero {...heroData} />
//       </section>

//       <section id="features">
//         <Features 
//           head={AIFeature.head}
//           desc={AIFeature.desc}
//           cards={AIFeature.cards}
//         />
//       </section>

//       <section id="use-cases">
//         <UseCases />
//       </section>

//        <section id="pricing">
       
// <Pricing
//   head={pricingData.head}
//   desc={pricingData.desc}
//   plans={pricingData.plans}
// />
//        </section>

//        <section id="testimonials">
        
//         <Testimonials
//          head={testimonialsData.head}
//          desc={testimonialsData.desc}
//          cards={testimonialsData.cards}
//          />
//        </section>
//     </div>
//   );
// };

// export default Dashbord;












import { heroData, AIFeature, testimonialsData, pricingData } from "../data/Data.js";
import Hero from "./Hero.jsx";
import Features from "./Features.jsx";
import UseCases from "./UseCases.jsx";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Pricing from "./Pricing.jsx";
import Testimonials from "./Testimonials.jsx";


const Dashbord = () => {



  return (
    <div>
      <section >
        <Hero {...heroData} />
      </section>

      <section >
        <Features 
          head={AIFeature.head}
          desc={AIFeature.desc}
          cards={AIFeature.cards}
        />
      </section>

      <section id="use-cases">
        <UseCases />
      </section>

       <section >
       
<Pricing
  head={pricingData.head}
  desc={pricingData.desc}
  plans={pricingData.plans}
/>
       </section>

       <section >
        
        <Testimonials
         head={testimonialsData.head}
         desc={testimonialsData.desc}
         cards={testimonialsData.cards}
         />
       </section>
    </div>
  );
};

export default Dashbord;