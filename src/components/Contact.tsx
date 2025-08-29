import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ReCAPTCHA from "react-google-recaptcha";
import { useTheme } from "../context/theme-context";
import { ArrowLeft } from "lucide-react";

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
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timeoutRef = useRef<number | null>(null);

  
  const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;
  const RECAPTCHA_SITE_KEY = import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY;

  const handleCaptcha = (value: string | null) => {
    console.log("Captcha value:", value);
    setCaptchaValue(value);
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
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setButtonPosition({ x: 0, y: 0 });
    setHasMoved(false);
  }, [i18n.language, resolvedTheme]);

  // Button runaway logic - escape within form boundaries
  const handleButtonAreaHover = () => {
    if (!captchaValue && !isMobile) {
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
      // Guaranteed minimum distance directions
      const directions = [
        { x: -200, y: -60 },   // Up-left (larger)
        { x: 200, y: -60 },    // Up-right (larger)
        { x: -200, y: 60 },    // Down-left (larger)
        { x: 200, y: 60 },     // Down-right (larger)
        { x: -220, y: 0 },     // Left (larger)
        { x: 220, y: 0 },      // Right (larger)
        { x: 0, y: -80 },      // Up (larger)
        { x: 0, y: 80 },       // Down (larger)
      ];
      
      // Randomly select a direction
      const randomDirection = directions[Math.floor(Math.random() * directions.length)];
      
      // Add significant randomness but maintain minimum distance
      const randomX = randomDirection.x + (Math.random() - 0.5) * 50;
      const randomY = randomDirection.y + (Math.random() - 0.5) * 40;
      
      // Ensure minimum distance from center (at least 150px)
      const distance = Math.sqrt(randomX * randomX + randomY * randomY);
      const minDistance = 150;
      
      let finalX = randomX;
      let finalY = randomY;
      
      if (distance < minDistance) {
        const scale = minDistance / distance;
        finalX = randomX * scale;
        finalY = randomY * scale;
      }
      
      setButtonPosition({ x: finalX, y: finalY });
      setHasMoved(true);
      
      // Set timeout to return to original position after 1 seconds
      timeoutRef.current = setTimeout(() => {
        setButtonPosition({ x: 0, y: 0 });
        setHasMoved(false);
        timeoutRef.current = null;
      }, 1000);
    }
  };

  const handleButtonAreaLeave = () => {
    // Don't reset when leaving the area - button stays escaped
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
          // Clear timeout and reset button position and states
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
          }
          setButtonPosition({ x: 0, y: 0 });
          setHasMoved(false);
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
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("message")}
              </label>
              <textarea
                rows={5}
                name="message"
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none placeholder:text-gray-400 dark:placeholder:text-gray-600"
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
                onMouseLeave={handleButtonAreaLeave}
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
                    disabled={isSubmitting/* || !captchaValue */ }
                    onMouseEnter={() => {
                      // When hovering over the moved button, escape again within bounds!
                      if (hasMoved && !captchaValue) {
                        // Clear existing timeout since user is interacting
                        if (timeoutRef.current) {
                          clearTimeout(timeoutRef.current);
                          timeoutRef.current = null;
                        }
                        
                        // Move to a new position with guaranteed minimum distance
                        const newDirections = [
                          { x: -180, y: -70 },
                          { x: 180, y: -70 },
                          { x: -180, y: 70 },
                          { x: 180, y: 70 },
                          { x: -200, y: 0 },
                          { x: 200, y: 0 },
                          { x: 0, y: -90 },
                          { x: 0, y: 90 },
                        ];
                        const newDirection = newDirections[Math.floor(Math.random() * newDirections.length)];
                        
                        // Add randomness but ensure minimum distance
                        const newX = newDirection.x + (Math.random() - 0.5) * 60;
                        const newY = newDirection.y + (Math.random() - 0.5) * 50;
                        
                        // Ensure minimum distance from current position
                        const currentDistance = Math.sqrt((newX - buttonPosition.x) ** 2 + (newY - buttonPosition.y) ** 2);
                        const minMoveDistance = 120;
                        
                        let finalNewX = newX;
                        let finalNewY = newY;
                        
                        if (currentDistance < minMoveDistance) {
                          const scale = minMoveDistance / currentDistance;
                          finalNewX = buttonPosition.x + (newX - buttonPosition.x) * scale;
                          finalNewY = buttonPosition.y + (newY - buttonPosition.y) * scale;
                        }
                        
                        setButtonPosition({ x: finalNewX, y: finalNewY });
                        
                        // Set new timeout for 3 seconds
                        timeoutRef.current = setTimeout(() => {
                          setButtonPosition({ x: 0, y: 0 });
                          setHasMoved(false);
                          timeoutRef.current = null;
                        }, 3000);
                      }
                    }}
                    className={`px-8 py-3 font-medium rounded-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 transition-all duration-300 ${
                      isSubmitting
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
