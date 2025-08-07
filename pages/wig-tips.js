import { motion } from "framer-motion";

export default function WigTips() {
  const tips = [
    {
      title: "Choosing the Right Wig",
      text: "Consider your face shape, lifestyle, and comfort. Lace-front wigs create a natural hairline, while shorter styles are easier to maintain.",
      img: "https://images.unsplash.com/photo-1615204816406-b999a01e4fc8?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Caring for Your Wig",
      text: "Wash your wig every 8–10 wears using sulfate-free shampoo. Always detangle gently with a wide-tooth comb.",
      img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Styling Like a Pro",
      text: "Use low-heat styling tools on heat-resistant wigs. For synthetic wigs, opt for steam styling instead of direct heat.",
      img: "https://images.unsplash.com/photo-1613296264725-3a46f05c40e3?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="container">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Wig Care & Styling Tips 💇‍♀️
      </motion.h1>

      <motion.p
        style={{ textAlign: "center", marginBottom: "30px", maxWidth: "700px", marginInline: "auto" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Elevate your wig game with our top tips for care, styling, and choosing the perfect look.
      </motion.p>

      <div className="tips-grid">
        {tips.map((tip, index) => (
          <motion.div
            className="tip-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.03 }}
          >
            <img src={tip.img} alt={tip.title} />
            <h2>{tip.title}</h2>
            <p>{tip.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
