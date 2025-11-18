import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Pricing = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const plans = [
    {
      name: "Free Trial",
      price: "$0",
      period: "14 days",
      description: "Perfect for trying out GenScan",
      features: [
        "50 scans per month",
        "Basic OCR",
        "Cloud storage (1GB)",
        "Mobile app access",
        "Email support",
      ],
      popular: false,
    },
    {
      name: "Monthly",
      price: "$29",
      period: "per month",
      description: "Great for individuals and small teams",
      features: [
        "Unlimited scans",
        "Advanced AI OCR",
        "Cloud storage (50GB)",
        "Mobile & desktop apps",
        "Priority support",
        "Team collaboration",
        "API access",
      ],
      popular: false,
    },
    {
      name: "Yearly",
      price: "$290",
      period: "per year",
      description: "Best value for growing businesses",
      features: [
        "Everything in Monthly",
        "Cloud storage (500GB)",
        "Advanced analytics",
        "Custom integrations",
        "Dedicated support",
        "Training sessions",
        "SLA guarantee",
      ],
      popular: true,
      savings: "Save $58",
    },
    {
      name: "Lifetime",
      price: "$990",
      period: "one-time",
      description: "Ultimate solution for power users",
      features: [
        "Everything in Yearly",
        "Unlimited storage",
        "White-label options",
        "On-premise deployment",
        "24/7 phone support",
        "Custom development",
        "Lifetime updates",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" ref={ref} className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Simple, <span className="text-primary">Transparent Pricing</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Choose the plan that fits your needs. No hidden fees, cancel anytime.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-flex items-center gap-1 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    <Sparkles className="h-4 w-4" />
                    Most Popular
                  </span>
                </div>
              )}

              <div
                className={`relative h-full bg-card border-2 rounded-2xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 ${
                  plan.popular
                    ? "border-accent sm:scale-105"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-card opacity-5 rounded-2xl" />
                )}

                <div className="relative space-y-4 md:space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">
                      {plan.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {plan.description}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl md:text-4xl font-bold text-foreground">
                        {plan.price}
                      </span>
                      <span className="text-sm md:text-base text-muted-foreground">
                        {plan.period}
                      </span>
                    </div>
                    {plan.savings && (
                      <span className="inline-block text-sm text-accent font-semibold">
                        {plan.savings}
                      </span>
                    )}
                  </div>

                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                        : "bg-primary hover:bg-primary-dark text-primary-foreground"
                    }`}
                    size="lg"
                  >
                    Get Started
                  </Button>

                  <ul className="space-y-3 pt-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
