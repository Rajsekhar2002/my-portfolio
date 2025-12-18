// Import React and required hooks
import React, { useRef, useState } from "react";

// Import EmailJS for sending emails directly from frontend
import emailjs from "@emailjs/browser";

// Import Toast notifications for success/error messages
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  // Reference to the form DOM element
  const form = useRef(null);

  // State to handle button loading state
  const [isSending, setIsSending] = useState(false);

  // Function to handle form submission
  const sendEmail = (e) => {
    e.preventDefault();          // Prevent page refresh
    setIsSending(true);          // Start loading state

    // Send form data using EmailJS
    emailjs
      .sendForm(
        "service_gu31ajw",        // EmailJS Service ID
        "template_aah8zw1",       // EmailJS Template ID
        form.current,             // Form reference
        "rzgdGz3N5X4il20EQ"       // EmailJS Public Key
      )
      .then(
        () => {
          // Reset form fields on success
          form.current.reset();

          // Show success notification
          toast.success("Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });

          setIsSending(false);    // Stop loading state
        },
        () => {
          // Show error notification
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });

          setIsSending(false);    // Stop loading state
        }
      );
  };

  return (
    // Contact section wrapper
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
    >
      {/* Toast notification container */}
      <ToastContainer />

      {/* Section heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">CONTACT</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4" />
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          I’d love to hear from you—reach out for any opportunities or questions!
        </p>
      </div>

      {/* Contact form card */}
      <div className="w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700">
        <h3 className="text-xl font-semibold text-white text-center mb-4">
          Connect With Me 🚀
        </h3>

        {/* Contact form */}
        <form ref={form} onSubmit={sendEmail} className="flex flex-col space-y-4">
          
          {/* User name input */}
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
          />

          {/* User email input */}
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
          />

          {/* Subject input */}
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
          />

          {/* Message textarea */}
          <textarea
            name="message"
            rows="4"
            placeholder="Message"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
          />

          {/* Submit button */}
          <button
            type="submit"
            disabled={isSending}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition disabled:opacity-50"
          >
            {isSending ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
