import React from "react";
import Banner from "../assets/contactBanner.webp";
import { Button } from "../Components/Button";

const ContactBanner = () => {
  return (
    <section
      className="p-5 relative w-full lg:h-[50vh] md:h-[70vh] xs:h-[70vh] mx-auto"
      aria-label="Contact Banner Section"
    >
      <picture className="absolute inset-0 ">
        <source srcSet={Banner} type="image/webp" />
        <img
          src={Banner}
          alt="Hero Banner"
          className="w-full h-full object-cover object-center"
        />
      </picture>
      <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center">
        <div className="xs:w-[90%] lg:w-[70%] flex flex-col items-center justify-center">
        <h2 className="text-white text-3xl md:text-5xl font-bold text-center">
          Get in Touch
        </h2>
        <p className="text-white text-lg md:text-xl mt-4 text-center">
          If you want to take your idea to the next level and work with a reliable team,
get in touch with us today. We’re ready to understand your vision and turn it into reality.
        </p>
        <br/>
        <Button text="Contact" ids="contact" link="/" color1="#bf2929" color2="#4d0909" />
        </div>
      </div>
    </section>
  );
};

export default ContactBanner;
