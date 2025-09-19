import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { useInView } from "react-intersection-observer";
import emailjs from "emailjs-com";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false });

    emailjs
      .send(
        "service_kd8eon7",
        "template_qw2u6op",
        formData,
        "USlFRmK_yPHdLo-8d"
      )
      .then(
        () => {
          setFormData({ name: "", email: "", message: "" });
          setStatus({ loading: false, success: true, error: false });

          // Hide success message after 3s
          setTimeout(() => setStatus({ ...status, success: false }), 3000);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setStatus({ loading: false, success: false, error: true });
        }
      );
  };

  const { ref: formRef, inView: formInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { ref: socialRef, inView: socialInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="bg-[#0a192f] text-white" id="contact">
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12">
          Contact Me
        </h2>

        {/* Success Message */}
        {status.success && (
          <div className="mb-6 p-4 bg-green-600 text-white rounded-md shadow-md animate-fade-in">
            ✅ Your message has been sent!
          </div>
        )}

        {/* Error Message */}
        {status.error && (
          <div className="mb-6 p-4 bg-red-600 text-white rounded-md shadow-md animate-fade-in">
            ❌ Something went wrong. Please try again later.
          </div>
        )}

        {/* Contact Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className={`flex flex-col gap-6 transition-all duration-700 ${
            formInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-12"
          }`}
        >
          {["name", "email", "message"].map((field) =>
            field !== "message" ? (
              <input
                key={field}
                type={field === "email" ? "email" : "text"}
                name={field}
                placeholder={`Your ${
                  field.charAt(0).toUpperCase() + field.slice(1)
                }`}
                value={formData[field]}
                onChange={handleChange}
                className="p-3 rounded-md bg-gray-800 border border-gray-600 focus:outline-none focus:border-[#64ffda] focus:ring-2 focus:ring-[#64ffda] transition"
                required
              />
            ) : (
              <textarea
                key={field}
                name={field}
                rows="5"
                placeholder="Your Message"
                value={formData[field]}
                onChange={handleChange}
                className="p-3 rounded-md bg-gray-800 border border-gray-600 focus:outline-none focus:border-[#64ffda] focus:ring-2 focus:ring-[#64ffda] transition"
                required
              ></textarea>
            )
          )}

          <button
            type="submit"
            disabled={status.loading}
            className={`px-6 py-3 font-semibold rounded-md transition flex justify-center items-center ${
              status.loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-[#64ffda] text-[#0a192f] hover:bg-[#52e0c4]"
            }`}
          >
            {status.loading ? (
              <span className="w-5 h-5 border-2 border-t-transparent border-[#0a192f] rounded-full animate-spin"></span>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
