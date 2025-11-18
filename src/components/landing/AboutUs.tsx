import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Target, Shield } from "lucide-react";

const AboutUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Zap, label: "Speed" },
    { icon: Target, label: "Accuracy" },
    { icon: Shield, label: "Ease of Use" },
  ];

  return (
    <section id="about" ref={ref} className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
                alt="About GenScan"
                className="w-full h-auto rounded-2xl shadow-xl"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-card opacity-10 rounded-2xl blur-3xl" />
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                About <span className="text-primary">GenScan</span>
              </h2>
              
              <div className="space-y-4 text-base sm:text-lg text-muted-foreground">
                <p>
                  GenScan revolutionizes the way businesses handle document digitization. 
                  Our AI-powered scanning technology delivers unmatched accuracy and speed, 
                  helping teams work smarter and faster.
                </p>
                
                <p>
                  Founded by industry experts with decades of experience, we understand 
                  the challenges of modern data management. That's why we built GenScan 
                  to be intuitive, powerful, and accessible to everyone.
                </p>
                
                <p>
                  Whether you're a small business or an enterprise, GenScan scales with 
                  your needs while maintaining the highest standards of security and reliability.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex flex-col items-center text-center space-y-2 p-3 sm:p-4 rounded-lg bg-background border border-border"
                >
                  <feature.icon className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
                  <span className="font-semibold text-sm sm:text-base text-foreground">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
