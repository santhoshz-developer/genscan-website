import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const faqs = [
    {
      question: "What is GenScan and how does it work?",
      answer:
        "GenScan is an AI-powered document scanning and management platform. Simply point your device's camera at any document, and our advanced AI technology automatically detects edges, enhances image quality, and extracts text using OCR. Everything is then securely stored in the cloud for easy access.",
    },
    {
      question: "Is my data secure with GenScan?",
      answer:
        "Absolutely. We use bank-level encryption (AES-256) for all data in transit and at rest. GenScan is compliant with GDPR, SOC 2, and ISO 27001 standards. We never share your data with third parties, and you maintain complete ownership of your documents.",
    },
    {
      question: "Can I use GenScan on multiple devices?",
      answer:
        "Yes! GenScan works seamlessly across all your devices. Install our apps on iOS, Android, Windows, or Mac, and your documents automatically sync via the cloud. You can start a scan on your phone and finish editing on your desktop.",
    },
    {
      question: "What file formats does GenScan support?",
      answer:
        "GenScan supports all major document formats including PDF, JPEG, PNG, TIFF, and HEIC. Our OCR technology can extract text from documents in 50+ languages, and you can export to PDF, Word, Excel, or plain text formats.",
    },
    {
      question: "How accurate is the OCR technology?",
      answer:
        "Our AI-powered OCR technology achieves 99%+ accuracy on clear documents and 95%+ on degraded or handwritten text. The system continuously learns and improves, and you can always review and edit extracted text before saving.",
    },
    {
      question: "Can I collaborate with my team on GenScan?",
      answer:
        "Yes! Team collaboration is built into all paid plans. Share documents, folders, or entire workspaces with team members. Set custom permissions, leave comments, and track changes. Real-time sync ensures everyone sees the latest version.",
    },
    {
      question: "What happens after my free trial ends?",
      answer:
        "After your 14-day free trial, you can choose to upgrade to a paid plan or continue with our limited free tier (50 scans/month). All your documents remain accessible, and you can upgrade at any time. No credit card required for the trial.",
    },
    {
      question: "Do you offer refunds?",
      answer:
        "Yes, we offer a 30-day money-back guarantee on all paid plans. If you're not satisfied with GenScan for any reason, contact our support team within 30 days of purchase for a full refund. No questions asked.",
    },
  ];

  return (
    <section id="faq" ref={ref} className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4">
            Everything you need to know about GenScan
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border border-border rounded-xl px-4 md:px-6 bg-card hover:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-foreground hover:text-primary py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm md:text-base text-muted-foreground leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
