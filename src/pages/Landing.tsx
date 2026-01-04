import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Landing() {
  const navigate = useNavigate();

  const scrollToMenu = () => {
    navigate('/menu');
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-0"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-cottage-green-900/70 via-cottage-green-800/60 to-cottage-green-900/80" />
          </div>
        </motion.div>

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-cottage-cream mb-6 drop-shadow-2xl">
              Food Cottage
            </h1>
            <p className="text-xl md:text-3xl text-cottage-sand mb-4 italic drop-shadow-lg">
              Homemade Goodness, Crafted with Love
            </p>
            <p className="text-lg md:text-xl text-cottage-beige mb-12 max-w-2xl mx-auto drop-shadow-lg">
              Experience the warmth of our cottage kitchen, where every dish is
              prepared with fresh, locally-sourced ingredients and a passion for
              authentic flavors.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToMenu}
              className="bg-cottage-orange-500 hover:bg-cottage-orange-600 text-white px-12 py-4 rounded-full text-xl font-semibold shadow-2xl transition-colors duration-300"
            >
              View Our Menu
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <ChevronDown className="h-10 w-10 text-cottage-cream" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-cottage-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif font-bold text-cottage-green-700 mb-6">
              Welcome to Our Cottage
            </h2>
            <p className="text-xl text-cottage-brown max-w-3xl mx-auto leading-relaxed">
              At Food Cottage, we believe in the simple pleasures of
              home-cooked meals. Our rustic kitchen brings together traditional
              recipes and fresh, quality ingredients to create dishes that warm
              the heart and satisfy the soul.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Fresh Ingredients',
                description:
                  'We source locally and use only the freshest ingredients for every dish.',
                icon: '🌿',
              },
              {
                title: 'Traditional Recipes',
                description:
                  'Time-tested recipes passed down through generations, perfected with care.',
                icon: '📖',
              },
              {
                title: 'Made with Love',
                description:
                  'Every meal is prepared with attention to detail and genuine passion.',
                icon: '❤️',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="text-6xl mb-4 text-center">{feature.icon}</div>
                <h3 className="text-2xl font-serif font-bold text-cottage-green-700 mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-cottage-brown text-center leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
