import React from "react";
import { motion } from "framer-motion";
import { Code, Wrench, Workflow, BarChart } from "lucide-react"; // ✅ Lucide Icons

const Wish = () => {
  return (
    <div className="min-h-screen bg-blue-950 p-8 flex items-center justify-center">
      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 50 }} // start hidden and down
        animate={{ opacity: 1, y: 0 }} // fade in and slide up
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-white p-8 rounded-2xl shadow-xl space-y-10 max-w-5xl mx-auto"
      >
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-4xl font-bold text-center text-green-700 flex items-center justify-center gap-3"
        >
          <BarChart className="w-10 h-10 text-green-700" />
          Wishlist Product Price Comparison (Web Application)
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-lg text-center text-gray-800"
        >
          This project is a responsive web application that helps users create wishlists 
          and compare product prices across multiple e-commerce platforms, ensuring they 
          get the best deals before making a purchase.
        </motion.p>

        {/* Languages & Frameworks */}
        <motion.div
          transition={{ type: "spring", stiffness: 200 }}
          className="p-6 rounded-xl shadow-md bg-blue-950 text-white"
        >
          <h2 className="text-2xl font-semibold mb-3 text-green-400 flex items-center gap-2">
            <Code className="w-6 h-6 text-green-400" /> Languages & Frameworks
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li><b>React.js:</b> Frontend framework for building interactive UI.</li>
            <li><b>Tailwind CSS:</b> For responsive and modern styling.</li>
            <li><b>Node.js & Express:</b> Backend APIs to fetch and process product data.</li>
            <li><b>MongoDB:</b> Database for storing user wishlists.</li>
          </ul>
        </motion.div>

        {/* Tools & APIs */}
        <motion.div
          transition={{ type: "spring", stiffness: 200 }}
          className="p-6 rounded-xl shadow-md bg-blue-950 text-white"
        >
          <h2 className="text-2xl font-semibold mb-3 text-blue-400 flex items-center gap-2">
            <Wrench className="w-6 h-6 text-blue-400" /> Tools & APIs
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li><b>REST APIs:</b> For fetching product price data from e-commerce sites.</li>
            <li><b>Axios / Fetch:</b> To handle API requests.</li>
            <li><b>JWT Authentication:</b> For secure user login and wishlist management.</li>
            <li><b>Responsive Design:</b> Works seamlessly on mobile, tablet, and desktop.</li>
          </ul>
        </motion.div>

        {/* Workflow */}
        <motion.div
          transition={{ type: "spring", stiffness: 200 }}
          className="p-6 rounded-xl shadow-md bg-blue-950 text-white"
        >
          <h2 className="text-2xl font-semibold mb-3 text-yellow-400 flex items-center gap-2">
            <Workflow className="w-6 h-6 text-yellow-400" /> Workflow
          </h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>User creates an account and logs in.</li>
            <li>Search for products across multiple e-commerce platforms.</li>
            <li>Add selected products to the wishlist.</li>
            <li>Compare prices from sites like Amazon, Flipkart, etc.</li>
            <li>Get recommendations for the best deal available.</li>
          </ol>
        </motion.div>

        {/* Final Output */}
        <motion.div
          transition={{ type: "spring", stiffness: 200 }}
          className="p-6 rounded-xl shadow-md bg-blue-950 text-white"
        >
          <h2 className="text-2xl font-semibold mb-3 text-purple-400 flex items-center gap-2">
            <BarChart className="w-6 h-6 text-purple-400" /> Final Output
          </h2>
          <p>
            The final application allows users to maintain their wishlist, view price 
            comparisons across platforms, and make smarter purchase decisions.  
            This ensures transparency, better savings, and an improved shopping experience.
          </p>
          <ul className="list-disc list-inside mt-3 space-y-1">
            <li>Fully responsive web app built with React + Tailwind CSS.</li>
            <li>Real-time product price fetching via APIs.</li>
            <li>Secure login & wishlist persistence.</li>
            <li>Helps users save money by finding the lowest prices.</li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Wish;
