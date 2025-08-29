import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ReCAPTCHA from "react-google-recaptcha";
import { useTheme } from "../context/theme-context";
import { ArrowLeft } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const { t, i18n } = useTranslation();
  const { resolvedTheme } = useTheme();
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);

  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [messageLength, setMessageLength] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  const MAX_MESSAGE_LENGTH = 500;

  
  const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;
  const RECAPTCHA_SITE_KEY = import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY;

  const handleCaptcha = (value: string | null) => {
    console.log("Captcha value:", value);
    setCaptchaValue(value);
    // When captcha is completed, return button to original position
    if (value) {
      setButtonPosition({ x: 0, y: 0 });
      setHasMoved(false);
    }
  };

  // Confetti celebration function
  const triggerConfetti = () => {
    // First burst from left
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.2, y: 0.6 },
      colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
    });

    // Second burst from right
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.8, y: 0.6 },
        colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
      });
    }, 200);

    // Final burst from center
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
      });
    }, 400);
  };

  // Mobile detection
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768); // Tablet ve mobil için 768px altı
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Reset captcha and button position when language or theme changes
  useEffect(() => {
    setCaptchaValue(null);
    setButtonPosition({ x: 0, y: 0 });
    setHasMoved(false);
    setMessageLength(0);
  }, [i18n.language, resolvedTheme]);



  // Button runaway logic - escape within form boundaries
  const handleButtonAreaHover = () => {
    if (!captchaValue && !isMobile) {
      // Don't set hover state here - it's handled in the container
      
      // Form-safe directions - more upward movement allowed
      const directions = [
        { x: -120, y: -70 },   // Up-left (higher)
        { x: 120, y: -70 },    // Up-right (higher)
        { x: -120, y: 25 },    // Down-left (less down)
        { x: 120, y: 25 },     // Down-right (less down)
        { x: -140, y: 0 },     // Left (same)
        { x: 140, y: 0 },      // Right (same)
        { x: 0, y: -80 },      // Up (much higher)
        { x: 0, y: 30 },       // Down (less down)
      ];
      
      // Randomly select a direction
      const randomDirection = directions[Math.floor(Math.random() * directions.length)];
      
      // Add minimal randomness to stay within form bounds
      const randomX = randomDirection.x + (Math.random() - 0.5) * 30;
      const randomY = randomDirection.y + (Math.random() - 0.5) * 20;
      
      // Ensure minimum distance from center but keep within form
      const distance = Math.sqrt(randomX * randomX + randomY * randomY);
      const minDistance = 100; // Reduced minimum distance
      
      let finalX = randomX;
      let finalY = randomY;
      
      if (distance < minDistance) {
        const scale = minDistance / distance;
        finalX = randomX * scale;
        finalY = randomY * scale;
      }
      
      // Clamp to safe form boundaries - more upward space, less downward
      finalX = Math.max(-150, Math.min(150, finalX));
      finalY = Math.max(-90, Math.min(35, finalY));
      
      setButtonPosition({ x: finalX, y: finalY });
      setHasMoved(true);
    }
  };




  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          time: new Date().toLocaleString(),
          name: form.current?.user_name.value,
          email: form.current?.user_email.value,
          message: form.current?.message.value,
          'g-recaptcha-response': captchaValue,
        },
        {
          publicKey: PUBLIC_KEY,
        }
      )
      .then(
        () => {
          console.log("SUCCESS!");
          setSubmitStatus('success');
          setIsSubmitting(false);
          if (form.current) {
            form.current.reset();
          }
          // Reset button position and states
          setButtonPosition({ x: 0, y: 0 });
          setHasMoved(false);
          setMessageLength(0);
          
          // 🎉 TRIGGER CONFETTI CELEBRATION! 🎉
          triggerConfetti();
          
          // Reset status after 5 seconds
          setTimeout(() => setSubmitStatus('idle'), 5000);
        },
        (error) => {
          console.log("FAILED...", error.text);
          setSubmitStatus('error');
          setIsSubmitting(false);
          // Reset status after 5 seconds
          setTimeout(() => setSubmitStatus('idle'), 5000);
        }
      );
  };

  return (
    <section className="px-4 py-12 max-w-7xl mx-auto" id="contact">
      <h3 className="text-4xl text-center mb-6 text-blue-500">
        {t("contact")}
      </h3>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
        {t("contact-description")}
      </p>
      <div className="flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="w-full max-w-2xl border border-gray-100 dark:border-gray-800 hover:border-blue-500 rounded-xs p-6 bg-gray-100 dark:bg-gray-900 hover:scale-103 transition-all duration-400 overflow-hidden relative"
        >
          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("name")}
              </label>
              <input
                type="text"
                name="user_name"
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder:text-gray-400 dark:placeholder:text-gray-600"
                placeholder={t("name")}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("email")}
              </label>
              <input
                type="email"
                name="user_email"
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder:text-gray-400 dark:placeholder:text-gray-600"
                placeholder={t("email")}
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("message")}
                </label>
                <span className={`text-sm transition-colors duration-200 ${
                  messageLength > MAX_MESSAGE_LENGTH 
                    ? 'text-red-500 font-medium' 
                    : messageLength > MAX_MESSAGE_LENGTH * 0.8
                    ? 'text-yellow-500'
                    : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {messageLength > 0 ? `${messageLength}/${MAX_MESSAGE_LENGTH}` : ''}
                </span>
              </div>
              <textarea
                rows={5}
                name="message"
                required
                onChange={(e) => setMessageLength(e.target.value.length)}
                className={`w-full px-4 py-3 border rounded-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 resize-none placeholder:text-gray-400 dark:placeholder:text-gray-600 ${
                  messageLength > MAX_MESSAGE_LENGTH
                    ? 'border-red-500 focus:ring-red-500'
                    : messageLength > MAX_MESSAGE_LENGTH * 0.8
                    ? 'border-yellow-500 focus:ring-yellow-500'
                    : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                }`}
                placeholder={t("message")}
              />
            </div>

            <div className="flex flex-row">
              <motion.div
                animate={{
                  rotate: !captchaValue && hasMoved && !isMobile ? [0, 2, -2, 0] : 0
                }}
                transition={{
                  duration: 0.3,
                  ease: "easeInOut"
                }}

              >
                <ReCAPTCHA
                  key={`${i18n.language}-${resolvedTheme}`}
                  sitekey={RECAPTCHA_SITE_KEY}
                  onChange={handleCaptcha}
                  theme={resolvedTheme}
                  size="normal"
                  type="image"
                  hl={i18n.language}
                />
              </motion.div>
              <motion.div
                animate={{
                  x: !captchaValue && hasMoved && !isMobile ? [0, 10, -10, 0] : 0  //shake left and right
                }}
                transition={{
                  duration: 0.5,
                  ease: "easeInOut"
                }}
                className="flex items-center justify-start"
              >
                <ArrowLeft className={`w-8 h-8 ${!captchaValue && hasMoved && !isMobile ? 'text-red-500' : 'text-transparent'}`} />
                <p className={`${!captchaValue && hasMoved && !isMobile ? 'text-red-500' : 'text-transparent'}`}>{t("please-verify")}</p>
              </motion.div>
            </div>
            
            {/* Status Messages */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 rounded-xs"
              >
                <p className="text-green-800 dark:text-green-200 text-center">
                  {t("message-sent")}
                </p>
              </motion.div>
            )}
            
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 rounded-xs"
              >
                <p className="text-red-800 dark:text-red-200 text-center">
                  {t("message-failed")}
                </p>
              </motion.div>
            )}
            
            <div className="flex justify-center">
              <div
                className={`relative ${isMobile ? 'p-4 overflow-hidden w-full' : 'px-12'}`}
                onMouseEnter={handleButtonAreaHover}
              >
                <motion.div
                  animate={{
                    x: isMobile ? 0 : buttonPosition.x,
                    y: isMobile ? 0 : buttonPosition.y,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 800,
                    damping: 20,
                    duration: 0.1
                  }}
                >
                  <button
                    ref={buttonRef}
                    type="submit"
                    disabled={isSubmitting || messageLength > MAX_MESSAGE_LENGTH}
                    onMouseEnter={() => {
                      // When hovering over the moved button, escape again within bounds!
                      if (hasMoved && !captchaValue) {
                        // Move to a new position within form boundaries - more upward movement
                        const newDirections = [
                          { x: -100, y: -60 },
                          { x: 100, y: -60 },
                          { x: -100, y: 20 },
                          { x: 100, y: 20 },
                          { x: -130, y: 0 },
                          { x: 130, y: 0 },
                          { x: 0, y: -70 },
                          { x: 0, y: 25 },
                        ];
                        const newDirection = newDirections[Math.floor(Math.random() * newDirections.length)];
                        
                        // Add minimal randomness to stay in bounds
                        const newX = newDirection.x + (Math.random() - 0.5) * 40;
                        const newY = newDirection.y + (Math.random() - 0.5) * 30;
                        
                        // Ensure minimum distance from current position
                        const currentDistance = Math.sqrt((newX - buttonPosition.x) ** 2 + (newY - buttonPosition.y) ** 2);
                        const minMoveDistance = 80; // Reduced minimum movement
                        
                        let finalNewX = newX;
                        let finalNewY = newY;
                        
                        if (currentDistance < minMoveDistance) {
                          const scale = minMoveDistance / currentDistance;
                          finalNewX = buttonPosition.x + (newX - buttonPosition.x) * scale;
                          finalNewY = buttonPosition.y + (newY - buttonPosition.y) * scale;
                        }
                        
                        // Clamp to form boundaries - more upward space, less downward
                        finalNewX = Math.max(-150, Math.min(150, finalNewX));
                        finalNewY = Math.max(-90, Math.min(35, finalNewY));
                        
                        setButtonPosition({ x: finalNewX, y: finalNewY });
                      }
                    }}
                    className={`px-8 py-3 font-medium rounded-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 transition-all duration-300 ${
                      isSubmitting || messageLength > MAX_MESSAGE_LENGTH
                        ? 'bg-gray-400 dark:bg-gray-600 text-white cursor-not-allowed'
                        : 'bg-blue-500 text-white hover:bg-blue-600 transform hover:scale-105 cursor-pointer'
                    }`}
                  >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      {t("sending")}
                    </div>
                  ) : (
                    t("send")
                  )}
                  </button>
                </motion.div>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
