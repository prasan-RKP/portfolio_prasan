import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { PiCoffee, PiHeartFill, PiX } from "react-icons/pi";
import "../stylesheets/chai.css";

const ChaiButton = ({ text, className }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsModalOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className={`${className ?? ""} chai-wrapper element`}
        aria-label={text}
      >
        <span className="chai-button">
          <span className="chai-bg-circle" />
          <span className="chai-text">{text}</span>
          <span className="chai-icon-wrapper">
            <PiCoffee className="chai-icon" />
          </span>
        </span>
      </button>

      {createPortal(
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              className="chai-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setIsModalOpen(false);
              }}
            >
              <motion.section
                className="chai-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="chai-modal-title"
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="chai-modal-close"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close donation modal"
                >
                  <PiX aria-hidden="true" />
                </button>

                <div className="chai-modal-heading">
                  <span className="chai-modal-icon">
                    <PiCoffee aria-hidden="true" />
                  </span>
                  <p className="chai-modal-eyebrow mb-4">A little kindness goes a long way</p>
                  <h2 id="chai-modal-title">Chai on you?</h2>
                  <p className="chai-modal-message">
                    Scan the code to send a chai.{" "}
                    <strong>Thank you for spreading love my way!</strong>
                  </p>
                </div>

                <div className="chai-scanner-frame">
                  <img
                    src="/images/upi.png"
                    alt="UPI scanner for payment through QR code"
                    className="chai-scanner-image"
                  />
                </div>
                <p className="chai-modal-amount">
                  One chai <span>·</span> ₹25
                </p>
                <p className="chai-modal-note">
                  Your support keeps the good things brewing ☕
                </p>
            
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default ChaiButton;
