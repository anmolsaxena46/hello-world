import React, { useState } from "react";
import { motion } from "framer-motion";

// Floating background with variant-based celebration
// Confetti burst for final YES 🎉
function ConfettiBurst() {
  const pieces = Array.from({ length: 30 });
  const emojis = ["🎉", "💖", "✨", "🌸", "💞", "❤️"];

  return (
    <div style={confettiStyles.wrapper}>
      {pieces.map((_, i) => (
        <motion.span
          key={i}
          initial={{ y: "-10vh", opacity: 1, rotate: 0 }}
          animate={{ y: "110vh", rotate: 360 }}
          transition={{
            duration: 2 + Math.random() * 1.5,
            delay: Math.random() * 0.3,
            ease: "easeIn",
          }}
          style={{
            ...confettiStyles.item,
            left: `${Math.random() * 100}%`,
            fontSize: `${1.2 + Math.random() * 1.5}rem`,
          }}
        >
          {emojis[i % emojis.length]}
        </motion.span>
      ))}
    </div>
  );
}

function FloatingBackground({ variant = "soft" }) {
  const items = Array.from({ length: variant === "celebrate" ? 22 : 12 });
  const emojiSets = {
    soft: ["✨", "🌸", "🪷"],
    celebrate: ["❤️", "💖", "💕", "💞", "🌹", "✨", "🌸", "⭐"],
  };
  const emojis = emojiSets[variant];

  return (
    <div style={bgStyles.wrapper}>
      {items.map((_, i) => (
        <motion.span
          key={i}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 12 + Math.random() * 8,
            delay: Math.random() * 6,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            ...bgStyles.item,
            left: `${Math.random() * 100}%`,
            fontSize: `${1.2 + Math.random() * 1.8}rem`,
          }}
        >
          {emojis[i % emojis.length]}
        </motion.span>
      ))}
    </div>
  );
}

export default function ValentineApp() {
  const questions = [
    "Hey love 💖 Do you believe in magic? ✨",
    "Do small surprises make you smile like this? 😊",
    "Do you know you make my world brighter every single day 🌸",
  ];

  const [step, setStep] = useState(0);
  const [showRudeMsg, setShowRudeMsg] = useState(false);
  const [yesScale, setYesScale] = useState(1);
  const [answeredYes, setAnsweredYes] = useState(false);

  const handleYes = () => {
    setShowRudeMsg(false);
    if (step < questions.length) {
      setStep((prev) => prev + 1);
    }
  };

  const handleNo = () => {
    if (step < questions.length) {
      setShowRudeMsg(true);
      setTimeout(() => setShowRudeMsg(false), 1500);
    } else {
      setYesScale((prev) => prev * 1.4);
    }
  };

  // FINAL YES SCREEN
  if (answeredYes) {
    return (
      <div style={styles.screenPink}>
        <FloatingBackground variant="celebrate" />
        <ConfettiBurst />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          style={styles.card}
        >
          <h1 style={styles.title}>YAYYYY 💕💖</h1>
          <p style={styles.text}>
            You said YES 🥹💫<br />
            My heart just did a happy little dance 💃💖<br />
            Best moment ever 😘✨
          </p>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            style={{ fontSize: "2rem", marginTop: "1rem" }}
          >
            🌹💐💞✨🪷
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // MAIN FLOW
  return (
    <div style={styles.screenGradient}>
      <FloatingBackground variant="soft" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.card}
      >
        <h1 style={styles.heading}>💖 Hey My Love 💖</h1>

        {step < questions.length ? (
          <>
            <p style={styles.question}>{questions[step]}</p>

            {showRudeMsg && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={styles.rude}
              >
                U are rude babie 😤💔
              </motion.p>
            )}

            <div style={styles.buttonRow}>
              <button onClick={handleYes} style={styles.yesBtn}>
                YES 💖
              </button>
              <button onClick={handleNo} style={styles.noBtn}>
                No 🙈
              </button>
            </div>
          </>
        ) : (
          <>
            <p style={styles.finalQuestion}>Will you be my Valentine? 💝🌹</p>

            <div style={styles.buttonRowWide}>
              <motion.button
                style={{ ...styles.yesBtn, transform: `scale(${yesScale})` }}
                onClick={() => setAnsweredYes(true)}
              >
                YES 💖
              </motion.button>
              <button onClick={handleNo} style={styles.noBtn}>
                No 🙈
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ fontSize: "1.8rem", marginTop: "1.5rem" }}
            >
              💞✨🌸💫🪷
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}

// ---------------- STYLES ----------------
const confettiStyles = {
  wrapper: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    zIndex: 2,
  },
  item: {
    position: "absolute",
    top: "-5vh",
  },
};

const bgStyles = {
  wrapper: {
    position: "fixed",
    inset: 0,
    overflow: "hidden",
    zIndex: 0,
    pointerEvents: "none",
  },
  item: {
    position: "absolute",
    bottom: "-10vh",
  },
};

const styles = {
  screenGradient: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #fbc2eb, #f9a8d4, #d8b4fe)",
  },
  screenPink: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#fde2e4",
  },
  card: {
    background: "white",
    padding: "2rem",
    borderRadius: "1.5rem",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
    maxWidth: "92vw",
    width: "100%",
    textAlign: "center",
  },
  heading: {
    fontSize: "1.8rem",
    marginBottom: "1.5rem",
    color: "#db2777",
  },
  title: {
    fontSize: "2.2rem",
    color: "#ec4899",
    marginBottom: "1rem",
  },
  text: {
    fontSize: "1.1rem",
    color: "#374151",
  },
  question: {
    fontSize: "1.2rem",
    marginBottom: "1.5rem",
    fontWeight: "600",
  },
  finalQuestion: {
    fontSize: "1.3rem",
    marginBottom: "2rem",
    color: "#be185d",
    fontWeight: "600",
  },
  rude: {
    color: "#dc2626",
    fontWeight: "700",
    marginBottom: "1rem",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "1.2rem",
  },
  buttonRowWide: {
    display: "flex",
    justifyContent: "center",
    gap: "3rem",
  },
  yesBtn: {
    padding: "0.7rem 1.5rem",
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "999px",
    fontSize: "1rem",
    cursor: "pointer",
  },
  noBtn: {
    padding: "0.7rem 1.5rem",
    background: "#e5e7eb",
    color: "#374151",
    border: "none",
    borderRadius: "999px",
    fontSize: "1rem",
    cursor: "pointer",
  },
};
