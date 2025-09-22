import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_vwlnvll",   // ✅ Your EmailJS Service ID
        "template_q1d52vn",  // ✅ Your EmailJS Template ID
        formRef.current,
        "6Du-6RHKV8C9xB5ny"  // ✅ Your EmailJS Public Key
      )
      .then(
        (result) => {
          alert("✅ Message sent successfully!");
          formRef.current.reset();
        },
        (error) => {
          alert("❌ Failed to send message. Error: " + error.text);
        }
      );
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-900 overflow-hidden">
      {/* 🔹 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/port2.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 🔹 Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* 🔹 Contact Container */}
      <div className="relative z-10 text-white backdrop-blur-md rounded-2xl shadow-xl p-10 w-[90%] max-w-3xl text-center">
        <h1 className="text-4xl font-bold mb-6">Contact Me</h1>
        <p className="mb-8">
          Have a project in mind or just want to say hello? Fill out the form
          below and I’ll get back to you soon!
        </p>

        {/* 🔹 Contact Form with EmailJS */}
        <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg border border-white bg-transparent placeholder-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
            required
          />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg border border-white bg-transparent placeholder-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            className="w-full p-3 rounded-lg border border-white bg-transparent placeholder-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg shadow-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
