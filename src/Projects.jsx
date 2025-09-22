import { Shield, ShoppingCart } from "lucide-react"; // ✅ Lucide Icons

export default function Projects() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-10">
      <h1 className="text-3xl font-bold text-center mb-8">My Projects</h1>

      {/* Project 1: Hate Speech Detection */}
      <div
        className="bg-blue-950 text-white p-6 rounded-2xl hover:scale-95 shadow-lg hover:shadow-2xl transition cursor-pointer"
        onClick={() => window.open("/Hate", "_blank")}
      >
        <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2">
          <Shield className="w-7 h-7 text-green-400" />
          Hate Speech Detection (Data Science)
        </h2>
        <p className="mb-4">
          A machine learning project to classify social media text into hate speech, offensive, or neutral categories. 
          This helps in monitoring harmful content and creating safer online communities.
        </p>
        <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Data preprocessing (cleaning text, removing stop words, stemming/lemmatization).</li>
          <li>Trained with machine learning algorithms (Logistic Regression, Naive Bayes, SVM).</li>
          <li>Used NLP techniques like TF-IDF and Word Embeddings.</li>
          <li>Achieved high accuracy in detecting hate/offensive language.</li>
          <li>Helps social platforms flag harmful content automatically.</li>
        </ul>
      </div>

      {/* Project 2: Wishlist Product Price Comparison */}
      <div
        className="bg-blue-950 text-white p-6 rounded-2xl hover:scale-95 shadow-lg hover:shadow-2xl transition cursor-pointer"
        onClick={() => window.open("/wish", "_blank")}
      >
        <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2">
          <ShoppingCart className="w-7 h-7 text-yellow-400" />
          Wishlist Product Price Comparison (Web Application)
        </h2>
        <p className="mb-4">
          A responsive web application that allows users to create a wishlist of products and compare prices 
          across multiple e-commerce platforms before making a purchase.
        </p>
        <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>User-friendly interface with wishlist creation and management.</li>
          <li>Product search and add-to-wishlist functionality.</li>
          <li>Real-time price comparison across multiple websites (Amazon, Flipkart, etc.).</li>
          <li>Responsive design that works across desktop, tablet, and mobile.</li>
          <li>Improves shopping experience by helping users find the best deals easily.</li>
        </ul>
      </div>
    </div>
  );
}
