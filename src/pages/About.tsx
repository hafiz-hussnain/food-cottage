import { motion } from 'framer-motion';
import { Heart, Leaf, Users } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-cottage-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-serif font-bold text-cottage-green-700 mb-6">
            Our Story
          </h1>
          <p className="text-xl text-cottage-brown max-w-3xl mx-auto leading-relaxed">
            A tale of passion, tradition, and the finest ingredients
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg"
              alt="Our Kitchen"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-serif font-bold text-cottage-green-700">
              Welcome to Food Cottage
            </h2>
            <p className="text-lg text-cottage-brown leading-relaxed">
              Founded in the heart of our community, Food Cottage began with a
              simple dream: to bring the warmth and comfort of home-cooked meals
              to everyone who walks through our doors. Our journey started in a
              small rustic kitchen, where recipes were perfected and memories
              were made.
            </p>
            <p className="text-lg text-cottage-brown leading-relaxed">
              Today, we continue that tradition, serving dishes that celebrate
              the beauty of fresh, locally-sourced ingredients combined with
              time-honored cooking techniques. Every pizza, every salad, every
              dish that leaves our kitchen carries with it the same care and
              attention we'd give to meals prepared for our own family.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-serif font-bold text-cottage-green-700 text-center mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: 'Fresh & Local',
                description:
                  'We partner with local farms and suppliers to bring you the freshest ingredients. From farm to table, we ensure quality at every step.',
              },
              {
                icon: Heart,
                title: 'Made with Love',
                description:
                  'Every dish is crafted with genuine passion and care. Our chefs pour their hearts into creating meals that comfort and delight.',
              },
              {
                icon: Users,
                title: 'Community First',
                description:
                  'We believe in giving back to our community and creating a welcoming space where everyone feels at home.',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="bg-cottage-orange-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-cottage-green-700 mb-4">
                  {value.title}
                </h3>
                <p className="text-cottage-brown leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-cottage-green-700 rounded-2xl p-12 text-center"
        >
          <h2 className="text-4xl font-serif font-bold text-cottage-cream mb-6">
            Our Commitment to Quality
          </h2>
          <p className="text-xl text-cottage-sand max-w-3xl mx-auto leading-relaxed mb-8">
            At Food Cottage, quality is never compromised. We hand-select every
            ingredient, from the ripest tomatoes to the finest cheeses. Our
            dough is made fresh daily, our herbs are grown in local gardens, and
            our recipes have been refined through years of dedication to the
            craft.
          </p>
          <p className="text-xl text-cottage-sand max-w-3xl mx-auto leading-relaxed">
            When you dine with us, you're not just having a meal – you're
            experiencing a tradition of excellence that spans generations.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
