import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Scan, 
  CloudUpload, 
  Lock, 
  Zap, 
  FileText, 
  Users, 
  BarChart, 
  Smartphone, 
  Globe 
} from "lucide-react";

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Scan,
      title: "AI-Powered Scanning",
      description: "Advanced AI technology ensures optimized capture every time with automatic edge detection. Includes automatic time and location stamping for data provenance.",
    },
    {
      icon: CloudUpload,
      title: "Cloud Storage",
      description: "Securely store and access your documents anywhere with automatic cloud backup.",
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Bank-level encryption and compliance with industry standards keep your data safe.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Process documents in seconds with our optimized scanning and processing engine.",
    },
    {
      icon: FileText,
      title: "OCR Technology",
      description: "Extract text from any document with our Intelligent OCR using Google ML Kit technology.",
    },
    {
      icon: Users,
      title: "Easy Sharing and Segmentation",
      description: "Share and collaborate on documents with your team in real-time.",
    },
    // {
    //   icon: BarChart,
    //   title: "Analytics Dashboard",
    //   description: "Track scanning activity and usage with comprehensive analytics and insights.",
    // },
    {
      icon: Smartphone,
      title: "Mobile Ready",
      description: "Scan on the go with our fully-featured mobile apps for Android.",
    },
    // {
    //   icon: Globe,
    //   title: "Multi-Language",
    //   description: "Support for 50+ languages with automatic language detection and translation.",
    // },
  ];

  return (
    <section id="features" ref={ref} className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Powerful <span className="text-primary">Features</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Everything you need to transform your document workflow
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-card opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300" />
              
              <div className="relative space-y-4">
                <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <feature.icon className="h-6 w-6" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
