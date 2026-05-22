import React from 'react';
import { motion } from 'framer-motion';
import TextType from '../TextType';


const heroProductImage = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=85&w=1100';

const EnterpriseHero = ({ featuredProduct }) => {
  const heroImage = featuredProduct?.images?.[0] || heroProductImage;

  return (
    <section className="enterprise-hero">
      <div className="enterprise-hero-inner">
        <motion.div
          className="hero-copy centered full-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <TextType
            as="h1"
            text={["Luxury shopping,\nbuilt to convert.", "Caryqel: The future\nof commerce.", "Elegance in every\nsingle detail."]}
            typingSpeed={60}
            deletingSpeed={30}
            pauseDuration={4000}
            loop={true}
            className="hero-title-animated"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default EnterpriseHero;
