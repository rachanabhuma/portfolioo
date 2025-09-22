import React from 'react'
import { motion } from "framer-motion"
import { Shield, Monitor, Database, Palette, Wrench, Brain, BarChart, BookOpen, Workflow, CheckCircle, Globe, AlertTriangle } from "lucide-react"

const Hate = () => {
  return (
    <div className="min-h-screen bg-blue-950 py-12 px-4 sm:px-6 lg:px-8">
      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white p-10 rounded-3xl shadow-2xl space-y-12 max-w-6xl mx-auto"
      >
        {/* Title */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 flex items-center justify-center gap-3">
            <Shield className="w-10 h-10 text-blue-700" />
            Hate Speech Detection
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
            A data science & AI/ML based project that detects offensive or abusive text from online
            platforms using NLP, Machine Learning, and Deep Learning approaches.
          </p>
        </div>

        {/* Languages */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-blue-50 p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-blue-800 flex items-center gap-2">
            <Monitor className="w-6 h-6 text-blue-800" /> Languages Used
          </h2>
          <ul className="grid md:grid-cols-3 gap-3 text-gray-700">
            <li className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600" /> Python – Core language
            </li>
            <li className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" /> SQL – Dataset storage
            </li>
            <li className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-2">
              <Palette className="w-5 h-5 text-blue-600" /> HTML/CSS – Frontend output
            </li>
          </ul>
        </motion.div>

        {/* Tools & Libraries */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-green-50 p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-green-800 flex items-center gap-2">
            <Wrench className="w-6 h-6 text-green-800" /> Tools & Libraries
          </h2>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
            <li className="bg-white p-3 rounded-lg shadow-sm">📂 NumPy & Pandas – Data processing</li>
            <li className="bg-white p-3 rounded-lg shadow-sm">🔤 NLTK & SpaCy – NLP preprocessing</li>
            <li className="bg-white p-3 rounded-lg shadow-sm">🤖 Scikit-Learn – ML algorithms</li>
            <li className="bg-white p-3 rounded-lg shadow-sm">📈 Matplotlib & Seaborn – Data visualization</li>
            <li className="bg-white p-3 rounded-lg shadow-sm">🧠 TensorFlow / Keras – Deep learning</li>
            <li className="bg-white p-3 rounded-lg shadow-sm">📓 Jupyter Notebook – Experiments</li>
          </ul>
        </motion.div>

        {/* Workflow */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-yellow-50 p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-yellow-800 flex items-center gap-2">
            <Workflow className="w-6 h-6 text-yellow-800" /> AI/ML Workflow
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Data collection from social media (tweets, comments).</li>
            <li>Cleaning: removing URLs, emojis, and stop words.</li>
            <li>Tokenization & Lemmatization for text normalization.</li>
            <li>Feature extraction with TF-IDF & Word2Vec embeddings.</li>
            <li>Splitting dataset into training & testing sets.</li>
            <li>Applying ML models: Naive Bayes, SVM, Logistic Regression.</li>
            <li>Evaluating models with accuracy, precision, recall, F1-score.</li>
            <li>Deep learning with LSTM for sequential context.</li>
            <li>Hyperparameter tuning & cross-validation.</li>
            <li>Deployment with Flask/Streamlit for real-time use.</li>
          </ol>
        </motion.div>

        {/* Final Output */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-purple-50 p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-purple-800 flex items-center gap-2">
            <BarChart className="w-6 h-6 text-purple-800" /> Final Output
          </h2>
          <p className="text-gray-700 mb-4">
            The system predicts whether input text contains <b>Hate Speech</b>, <b>Offensive
            Language</b>, or <b>Neutral Content</b>. It achieves ~90% accuracy with ML models and
            even higher with deep learning for longer text.
          </p>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
            <li className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" /> Accuracy ~90% (SVM & Logistic Regression)
            </li>
            <li className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" /> LSTM captures contextual meaning better
            </li>
            <li className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" /> Flask/Streamlit web interface
            </li>
            <li className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" /> Helps filter online abusive content
            </li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Hate
