import React from "react";
import home from '../assets/images/homes1.png';
import arrow from '../assets/images/arrow.png';

function WhyChooseUs() {
  const points = [
    {
      title: "Trusted Professionals",
      description: "All our service providers are thoroughly vetted and highly skilled, ensuring reliable and safe services for your home."
    },
    {
      title: "Quality & Reliability",
      description: "From plumbing to cleaning, we use the best tools and techniques to deliver consistent, top-quality results every time."
    },
    {
      title: "Convenience at Your Fingertips",
      description: "Book services anytime, anywhere, through our easy-to-use platform and get professionals at your doorstep."
    },
    {
      title: "Transparent Pricing",
      description: "No hidden fees. Know exactly what you are paying for with clear and upfront pricing."
    },
    {
      title: "Eco-Friendly & Safe",
      description: "We care about your home and the environment. Our products are eco-friendly and safe for your family and pets."
    },
    {
      title: "100% Satisfaction Guarantee",
      description: "Your happiness is our priority. If you’re not satisfied with a service, we make it right."
    },
  ];

  return (
    <section className="py-20 overflow-hidden">
        <div
  style={{
    backgroundImage: `url(${home}), url(${home})`,
    backgroundRepeat: "no-repeat, no-repeat",
    backgroundPosition: "-120px -40px, calc(1160px - 20px)",
    backgroundSize: "250px, 220px",
  }}
  className="w-full py-32 px-6 rounded-3xl bg-cover bg-center"
>
  <h2
    className="text-6xl  font-bold text-center mb-12"
    style={{ fontFamily:    "Playwrite GB S, cursive" }}
  >
    <img width={"180px"} src={arrow} alt="" />
    Why Choose Us?
  </h2>
  
</div>

      
      <div className="max-w-6xl mx-auto px-6">
        

        

        <div className="grid overflow-hidden md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-4xl font-bold mb-3" style={{ fontFamily: "Cormorant, serif" }}>
                {point.title}
              </h3>
              <p className="text-gray-700 mt-10" style={{ fontFamily: "Underdog, system-ui" }}>
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
