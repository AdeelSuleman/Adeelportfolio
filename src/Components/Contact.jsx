import { useState, useRef, memo } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { styles } from "../Styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../Utils/motion";
import EarthCanvas from "./Canvas/Earth";

const Contact = () => {
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_d3kodzc",
        "template_bmtw5oh",
        {
          form_name: form.name,
          to_name: "adeel",
          form_email: form.email,
          to_email: "adeelsuleman29@gmail.com",
          message: form.message,
        },
        "OZO0SUyPC0iFnnOYy"
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you soon.");
          setForm({ name: "", email: "", message: "" });
        },
        () => {
          setLoading(false);
          alert("Something went wrong.");
        }
      );
  };

  return (
    <section id="contact" className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-5 overflow-hidden">
      {/* Form */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        viewport={{ once: true }}      // ✅ animate once
        className="flex-[0.90] bg-[#0b132b] p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
          aria-label="Contact form"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4 text-lg">
              Your Name
            </span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's Your Name"
              required
              aria-required="true"
              className="bg-[#091533] py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none font-medium"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-4 text-lg">
              Your Email
            </span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's Your Email"
              required
              aria-required="true"
              className="bg-[#091533] py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none font-medium"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-4 text-lg">
              Message
            </span>
            <textarea
              rows="7"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What do you want to say"
              className="bg-[#091533] py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none font-medium"
            />
          </label>

          <button
            type="submit"
            aria-busy={loading}
            className="bg-[#091533] hover:bg-[#d68c45] hover:text-[#0b132b] py-3 px-8 outline-none w-fit text-white font-bold shadow-md rounded-xl"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      {/* Earth */}
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        viewport={{ once: true }}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      >
        <EarthCanvas />
      </motion.div>
    </section>
  );
};

export default SectionWrapper(memo(Contact), "contact");