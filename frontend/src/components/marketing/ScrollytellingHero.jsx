import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import './ScrollytellingHero.css';

const FRAME_COUNT = 240;
const FRAME_PREFIX = 'ezgif-frame-';
const FRAME_EXT = '.jpg';
const BASE_PATH = '/shoe_frames/';

const ScrollytellingHero = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll for butter-smooth animation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload images
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages = [];
      let loadedCount = 0;

      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const frameNum = String(i).padStart(3, '0');
        img.src = `${BASE_PATH}${FRAME_PREFIX}${frameNum}${FRAME_EXT}`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === FRAME_COUNT) {
            setIsLoaded(true);
          }
        };
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    preloadImages();
  }, []);

  // Draw frame on canvas
  const renderFrame = (index) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const ctx = canvas.getContext('2d');
    const img = images[Math.floor(index)];
    
    if (img && img.complete) {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate aspect ratio to fit image
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasRatio > imgRatio) {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }
  };

  // Sync canvas with scroll
  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest) => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(latest * FRAME_COUNT)
      );
      renderFrame(frameIndex);
    });

    // Initial render
    renderFrame(0);

    return () => unsubscribe();
  }, [smoothProgress, images]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth * window.devicePixelRatio;
        canvas.height = window.innerHeight * window.devicePixelRatio;
        renderFrame(Math.floor(smoothProgress.get() * (FRAME_COUNT - 1)));
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [images]);

  // Copy visibility transforms
  // Synchronize all transforms to the smooth spring progress
  const introOpacity = useTransform(smoothProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const introY = useTransform(smoothProgress, [0, 0.15], [0, -40]);
  const introDisplay = useTransform(smoothProgress, [0.16, 0.17], ["flex", "none"]);
  
  const rotationOpacity = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [0, 1, 1, 0]);
  const rotationDisplay = useTransform(smoothProgress, [0.14, 0.15, 0.55, 0.56], ["none", "flex", "flex", "none"]);
  
  const soleOpacity = useTransform(smoothProgress, [0, 0.5, 0.6, 0.75, 0.85], [0, 0, 1, 1, 0]);
  const soleDisplay = useTransform(smoothProgress, [0.49, 0.5, 0.85, 0.86], ["none", "flex", "flex", "none"]);
  
  const finalOpacity = useTransform(smoothProgress, [0, 0.8, 0.9, 1], [0, 0, 1, 1]);
  const finalScale = useTransform(smoothProgress, [0, 0.8, 0.9], [0.8, 0.8, 1]);
  const finalDisplay = useTransform(smoothProgress, [0.79, 0.8], ["none", "flex"]);
  
  const coreOpacity = useTransform(smoothProgress, [0, 0.3, 0.4, 0.6, 0.7], [0, 0, 1, 1, 0]);
  const coreScale = useTransform(smoothProgress, [0.3, 0.4], [0.8, 1]);
  const coreDisplay = useTransform(smoothProgress, [0.29, 0.3, 0.7, 0.71], ["none", "flex", "flex", "none"]);
  
  const canvasOpacity = useTransform(smoothProgress, [0.9, 1], [1, 1]); // Stay visible

  return (
    <div ref={containerRef} className="scrolly-container">
      {/* Fixed Background Layer */}
      <div className="scrolly-background-fixed">
        <motion.canvas 
          ref={canvasRef} 
          className="scrolly-canvas" 
          style={{ opacity: canvasOpacity }}
        />
        <div className="scrolly-overlay" />
        <div className="watermark-mask" />
        
        {/* Cinematic Glow Accents */}
        <div className="scrolly-glow top-accent" />
        <div className="scrolly-glow bottom-accent" />
      </div>

      {/* Scrolling Content Phases */}
      {isLoaded && (
        <div className="scrolly-content-layers">
        {/* Phase 1: Intro */}
        <motion.div 
          className="scrolly-section section-center"
          style={{ opacity: introOpacity, y: introY, display: introDisplay }}
        >
          <h1 className="hero-title"><span className="brand-permanent">CARYQEL</span></h1>
          <p className="hero-tagline">The New Standard in Digital Luxury.</p>
        </motion.div>

        {/* Phase 2: Rotation */}
        <motion.div 
          className="scrolly-section section-left"
          style={{ opacity: rotationOpacity, display: rotationDisplay }}
        >
          <h2 className="section-title">Precision Crafted.</h2>
          <p className="section-desc">Curated selections for those who demand excellence in every detail.</p>
        </motion.div>

        {/* Stylish Center Overlay */}
        <motion.div 
          className="scrolly-section section-center stylish-reveal"
          style={{ opacity: coreOpacity, scale: coreScale, display: coreDisplay }}
        >
          <h2 className="stylish-title">CURATED EXCELLENCE</h2>
        </motion.div>

        {/* Phase 3: Sole Reveal */}
        <motion.div 
          className="scrolly-section section-right"
          style={{ opacity: soleOpacity, display: soleDisplay }}
        >
          <h2 className="section-title">Seamless Experience.</h2>
          <p className="section-desc">Every interaction reimagined for a fluid, premium shopping journey.</p>
        </motion.div>

        {/* Phase 4: Final Hero */}
        <motion.div 
          className="scrolly-section section-center"
          style={{ opacity: finalOpacity, scale: finalScale, display: finalDisplay }}
        >
          <h2 className="hero-title"><span className="brand-permanent">CARYQEL</span></h2>
          <p className="hero-tagline">Experience the Next Step.</p>
          <button className="cta-btn" onClick={() => navigate('/products')}>
            Explore Now <FiArrowRight />
          </button>
        </motion.div>
      </div>
      )}

      {!isLoaded && (
        <div className="loader-overlay">
          <div className="loader-text">CARYQEL PERFORMANCE</div>
          <div className="loader-bar">
            <motion.div 
              className="loader-fill"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2 }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ScrollytellingHero;
