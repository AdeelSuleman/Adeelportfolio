"use client";

import { useState, useRef, memo } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import emailjs from "@emailjs/browser";
import { styles } from "../Styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../Utils/motion";

const EarthCanvas = dynamic(() => import("./Canvas/Earth"), { ssr: false });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "", honeypot: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = "Name must be at least 2 characters.";
    if (!EMAIL_RE.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.message.trim() || form.message.trim().length < 10) e.message = "Message must be at least 10 characters.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Honeypot check — bots fill hidden fields
    if (form.honeypot) return;

    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setSendError(false);

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          form_name: form.name,
          to_name: "Adeel",
          form_email: form.email,
          to_email: "adeelsuleman29@gmail.com",
          message: form.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setLoading(false);
        setSubmitted(true);
        setForm({ name: "", email: "", message: "", honeypot: "" });
      })
      .catch(() => {
        setLoading(false);
        setSendError(true);
      });
  };

  return (
    <section id="contact" className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-5 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        viewport={{ once: true }}
        className="flex-[0.90] bg-[#0b132b] p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        {submitted ? (
          <div className="mt-12 flex flex-col items-center justify-center gap-4 py-16">
            <div className="w-16 h-16 rounded-full bg-[#d68c45]/20 border border-[#d68c45]/40 flex items-center justify-center text-3xl">✓</div>
            <p className="text-white text-xl font-semibold">Message Sent!</p>
            <p className="text-secondary text-sm text-center">Thank you for reaching out. I will get back to you soon.</p>
            <button onClick={() => setSubmitted(false)} className="mt-4 px-6 py-2 rounded-xl border border-white/10 text-white/60 hover:text-white text-sm transition-colors">Send another</button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col gap-6" aria-label="Contact form" noValidate>
            {/* Honeypot — hidden from humans, bots fill it */}
            <input type="text" name="honeypot" value={form.honeypot} onChange={handleChange} style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <label className="flex flex-col gap-2" htmlFor="contact-name">
              <span className="text-white font-medium text-lg">Your Name</span>
              <input id="contact-name" type="text" name="name" value={form.name} onChange={handleChange} placeholder="What's your name?" autoComplete="name" className={`bg-[#091533] py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none font-medium border ${errors.name ? "border-red-500" : "border-transparent focus:border-[#d68c45]/50"} transition-colors`} />
              {errors.name && <span className="text-red-400 text-[12px]">{errors.name}</span>}
            </label>

            <label className="flex flex-col gap-2" htmlFor="contact-email">
              <span className="text-white font-medium text-lg">Your Email</span>
              <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="What's your email?" autoComplete="email" className={`bg-[#091533] py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none font-medium border ${errors.email ? "border-red-500" : "border-transparent focus:border-[#d68c45]/50"} transition-colors`} />
              {errors.email && <span className="text-red-400 text-[12px]">{errors.email}</span>}
            </label>

            <label className="flex flex-col gap-2" htmlFor="contact-message">
              <span className="text-white font-medium text-lg">Message</span>
              <textarea id="contact-message" rows={7} name="message" value={form.message} onChange={handleChange} placeholder="What would you like to say?" className={`bg-[#091533] py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none font-medium border ${errors.message ? "border-red-500" : "border-transparent focus:border-[#d68c45]/50"} transition-colors resize-none`} />
              {errors.message && <span className="text-red-400 text-[12px]">{errors.message}</span>}
            </label>

            {sendError && <p className="text-red-400 text-[13px] text-center">Something went wrong. Please try again.</p>}

            <button type="submit" disabled={loading} aria-busy={loading} className="bg-[#091533] hover:bg-[#d68c45] hover:text-[#0b132b] py-3 px-8 outline-none w-fit text-white font-bold shadow-md rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </motion.div>

      <motion.div variants={slideIn("right", "tween", 0.2, 1)} viewport={{ once: true }} className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]">
        <EarthCanvas />
      </motion.div>
    </section>
  );
};

export default SectionWrapper(memo(Contact), "contact");
