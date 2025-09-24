export default function Contact() {
  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-700">Contact Us</h1>
      <p className="text-gray-600">
        Have questions or want to place an order? Fill out the form below or
        reach us directly via email/phone.
      </p>

      {/* Simple Contact Form */}
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded"
          required
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded"
          rows={5}
          required
        ></textarea>
        <button
          type="submit"
          className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800"
        >
          Send Message
        </button>
      </form>

      <div className="text-gray-600 mt-6">
        <p><strong>Email:</strong> support@bizcards.com</p>
        <p><strong>Phone:</strong> +92 300 1234567</p>
        <p><strong>Address:</strong> Lahore, Pakistan</p>
      </div>
    </div>
  );
}
