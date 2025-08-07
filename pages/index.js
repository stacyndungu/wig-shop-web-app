import { motion } from "framer-motion";

export default function Home() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const cards = [
    {
      title: "✨ Uses of Wigs",
      content:
        "Wigs are perfect for fashion, medical hair loss, cosplay, and protective styling. They let you switch up your look without commitment!",
    },
    {
      title: "🎭 Fun Wig Fact",
      content:
        "In the 18th century, powdered wigs were a symbol of status and hygiene—used to cover lice-infested hair!",
    },
    {
      title: "💡 Styling Tip",
      content:
        "Use a wide-tooth comb and detangle from the ends upward. Heatless styling preserves wig fibers and keeps them looking fresh.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 text-center" style={{ background: "linear-gradient(to bottom right, #f3e8ff, #fde2e4)" }}>
      <motion.h1
        className="text-5xl font-bold text-purple-700 mb-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Wig Shop 🛍️
      </motion.h1>

      <motion.p
        className="text-lg text-gray-700 mb-8 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Discover your perfect look with our stylish wig collection. Whether you're shopping, selling, or managing—you're in the right place.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full px-4">
        {cards.map(({ title, content }, index) => (
          <motion.div
            key={index}
            className="glassy-card p-6 text-left"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 + index * 0.2, duration: 0.5 }}
          >
            <h2 className="glassy-title">{title}</h2>
            <p className="glassy-text">{content}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
