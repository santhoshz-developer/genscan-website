import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const Reviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reviews = [
    {
      name: "Sarah Johnson",
      title: "CEO, TechCorp",
      rating: 5,
      review: "GenScan has revolutionized our document management. The AI accuracy is outstanding, and our team loves the intuitive interface.",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Michael Chen",
      title: "Operations Manager",
      rating: 5,
      review: "We've tried many scanning solutions, but GenScan is by far the best. The speed and accuracy are unmatched.",
      avatar: "https://i.pravatar.cc/150?img=13",
    },
    {
      name: "Emily Rodriguez",
      title: "Digital Manager",
      rating: 5,
      review: "The mobile app is a game-changer. I can scan and process documents on the go, which has dramatically improved my productivity.",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "David Thompson",
      title: "CTO, InnovateLabs",
      rating: 4,
      review: "Excellent product with great support. The team collaboration features have streamlined our workflows significantly.",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Lisa Wang",
      title: "Project Manager",
      rating: 5,
      review: "GenScan's OCR technology is incredibly accurate. It's saved us countless hours of manual data entry.",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "James Miller",
      title: "Small Business Owner",
      rating: 5,
      review: "As a small business, we needed an affordable yet powerful solution. GenScan delivers on both fronts!",
      avatar: "https://i.pravatar.cc/150?img=14",
    },
  ];

  return (
    <section id="reviews" ref={ref} className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            What Our <span className="text-primary">Users Say</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Join thousands of satisfied customers who trust GenScan
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 h-full min-h-[280px] hover:border-primary/50 transition-all duration-300 hover:shadow-xl flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < review.rating
                          ? "text-accent fill-accent"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-sm md:text-base text-foreground leading-relaxed flex-1 mb-4">
                  "{review.review}"
                </p>

                <div className="flex items-center gap-3 md:gap-4 pt-4 border-t border-border mt-auto">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full"
                  />
                  <div>
                    <p className="text-sm md:text-base font-semibold text-foreground">{review.name}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{review.title}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
