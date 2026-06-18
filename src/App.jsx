import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import Mamuimage from "./assets/Mamuimage.jpeg";
import "./App.css";

// Floating Hearts Background Component
function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generateHearts = () => {
      const newHearts = [];
      for (let i = 0; i < 15; i++) {
        newHearts.push({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 5,
          duration: 3 + Math.random() * 4,
          size: 10 + Math.random() * 20,
          opacity: 0.1 + Math.random() * 0.3,
        });
      }
      setHearts(newHearts);
    };
    generateHearts();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-300"
          style={{
            left: `${heart.left}%`,
            bottom: "-50px",
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: -1200,
            opacity: [0, heart.opacity, 0],
            x: [0, Math.sin(heart.id) * 50, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}

// Typewriter Effect Component
function TypewriterText({ text, delay = 0 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [text, started]);

  return <span>{displayedText}</span>;
}

// Section 1: Landing Page
function LandingPage({ onYesClick }) {
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [noBtnRotation, setNoBtnRotation] = useState(0);
  const [noBtnScale, setNoBtnScale] = useState(1);
  const [tooltip, setTooltip] = useState("");
  const [showQuestion, setShowQuestion] = useState(false);
  const containerRef = useRef(null);
  const noBtnRef = useRef(null);

  const funnyTooltips = [
    "Arre yaar, Yes daba do 😭",
    "Kya kar rahe ho? 😂",
    "Sharam karo 😤",
    "Dil todoge kya? 💔",
    "Mummy ne mana kiya hai 😏",
    "Aise nahi chalega 😎",
    "Galat button hai ji 😌",
    "Soch lo, last chance 😏",
    "Dil se pucho ❤️",
    "Bhai rehne de 😂",
    "Itna attitude? 😭",
    "Kya fayda No dabake 😤",
    "Ye button sirf decoration hai 🎨",
    "Aaj No unavailable hai 🚫",
    "Server busy, Yes try karo 😎",
    "No ka stock khatam ho gaya 📦",
    "Dil garden garden ho jayega 🌸",
    "Nakhre kam karo madam 😌",
    "Jyada smart mat bano 😏",
    "Ab toh Yes hi banta hai ❤️",
  ];

  const moveNoButton = useCallback(() => {
    const container = containerRef.current;
    const button = noBtnRef.current;

    if (!container || !button) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    console.log("DAta", containerRect);

    const maxX = containerRect.width / 2.5 - buttonRect.width;

    const maxY = containerRect.height / 2.5 - buttonRect.height;

    const newX = (Math.random() - 0.5) * maxX * 2;

    const newY = (Math.random() - 0.5) * maxY * 2;

    setNoBtnPosition({
      x: newX,
      y: newY,
    });

    setTooltip(funnyTooltips[Math.floor(Math.random() * funnyTooltips.length)]);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowQuestion(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleYesClick = () => {
    // Trigger confetti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff69b4", "#ff1493", "#ff6b6b", "#ffd700", "#ff4500"],
    });

    // Second burst
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ff69b4", "#ff1493", "#ff6b6b"],
      });
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ff69b4", "#ff1493", "#ff6b6b"],
      });
    }, 300);

    setTimeout(onYesClick, 500);
  };

  return (
    <motion.div
      ref={containerRef}
      className="min-h-[100vh] flex flex-col items-center justify-center relative z-10 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="text-center mb-8"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 animate-pulse-heart select-none">
          Hey ❤️
        </h1>
      </motion.div>

      <div className="">
        {tooltip && (
          <motion.div
            style={{ marginTop: "20px" }}
            className="select-none text-[1.4rem] text-bold text-pink-300 px-6 py-3 bg-white/95 backdrop-blur-md rounded-2xl border-2 border-pink-300 shadow-2xl shadow-pink-500/30 whitespace-nowrap"
          >
            ✨ {tooltip}
          </motion.div>
        )}
      </div>
      {/* <AnimatePresence>
        {tooltip && (
          <motion.div
            className="
  absolute
  z-50

  px-6 py-3

  bg-white/95
  backdrop-blur-md

  rounded-2xl

  border-2 border-pink-300

  shadow-2xl
  shadow-pink-500/30

  text-pink-600
  text-xl md:text-2xl
  font-bold

  whitespace-nowrap
"
            initial={{
              opacity: 0,
              scale: 0.8,
              y: -10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.8,
              y: 10,
            }}
            transition={{
              duration: 0.25,
            }}
            style={{
              left: `${noBtnPosition.x + 30}px`,
              top: `${noBtnPosition.y - 50}px`,
            }}
          >
            ✨ {tooltip}
          </motion.div>
        )}
      </AnimatePresence> */}
      <motion.p
        className="text-xl md:text-2xl text-pink-200 mb-4 select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <TypewriterText
          text="I have something important to ask you..."
          delay={500}
        />
      </motion.p>

      <AnimatePresence>
        {showQuestion && (
          <motion.div
            className="mt-8"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center select-none">
              <TypewriterText
                text="Will you go on a date with me? 🥺"
                delay={2000}
              />
            </h2>

            <div className="relative flex flex-col md:flex-row gap-6 items-center justify-center min-h-[200px]">
              <motion.button
                style={{ padding: "1rem 2rem" }}
                onClick={handleYesClick}
                className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl md:text-2xl font-bold rounded-full shadow-lg hover:shadow-pink-500/50 transition-all duration-300 hover:scale-105"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Yes 💖
              </motion.button>

              <motion.button
                ref={noBtnRef}
                onMouseEnter={moveNoButton}
                onFocus={moveNoButton}
                onTouchStart={(e) => {
                  e.preventDefault();
                  moveNoButton();
                }}
                onClick={(e) => {
                  e.preventDefault();
                  moveNoButton();
                }}
                className="
  bg-gradient-to-r
  from-rose-200
  via-pink-200
  to-purple-200

  rounded-full

  text-gray-800
  font-bold
  text-xl

  border border-white/40

  shadow-xl
  shadow-pink-400/30

  hover:from-rose-300
  hover:via-pink-300
  hover:to-purple-300

  hover:scale-105
  hover:-translate-y-1

  transition-all
  duration-300

  cursor-pointer
  select-none
"
                style={{
                  padding: "1rem 2rem",
                  transform: `translate(${noBtnPosition.x}px, ${noBtnPosition.y}px) rotate(${noBtnRotation}deg) scale(${noBtnScale})`,
                  transition: "all 0.3s ease-out",
                }}
              >
                No 😒
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Section 2: Date Form
function DateForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    date: "",
    food: "",
    time: "",
  });
  const [errors, setErrors] = useState({});

  const foodOptions = [
    {
      value: "pizza",
      label: "Pizza",
      image:
        "https://cdn.pixabay.com/photo/2020/05/17/04/22/pizza-5179939_1280.jpg",
    },
    {
      value: "burger",
      label: "Burger",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    },
    {
      value: "pasta",
      label: "Pasta",
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    },
    {
      value: "sushi",
      label: "Sushi",
      image:
        "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400",
    },
    {
      value: "icecream",
      label: "Ice Cream",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
    },
    {
      value: "Noodles",
      label: "Noodles",
      image:
        "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400",
    },
  ];

  const timeOptions = [
    { value: "", label: "Pick a time..." },
    { value: "10:00 AM", label: "10:00 AM 🌅" },
    { value: "11:00 AM", label: "11:00 AM 🌅" },
    { value: "12:00 PM", label: "12:00 PM ☀️" },
    { value: "1:00 PM", label: "1:00 PM ☀️" },
    { value: "2:00 PM", label: "2:00 PM ☀️" },
    { value: "3:00 PM", label: "3:00 PM 🌤️" },
    { value: "4:00 PM", label: "4:00 PM 🌤️" },
    { value: "5:00 PM", label: "5:00 PM 🌇" },
    { value: "6:00 PM", label: "6:00 PM 🌇" },
    { value: "7:00 PM", label: "7:00 PM 🌙" },
    { value: "8:00 PM", label: "8:00 PM 🌙" },
    { value: "9:00 PM", label: "9:00 PM ⭐" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.date) newErrors.date = "Don't forget to pick a date! 📅";
    if (!formData.food) newErrors.food = "What should we eat? 🍕";
    if (!formData.time) newErrors.time = "What time works for you? ⏰";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2
        className="text-4xl md:text-6xl font-bold text-white mb-8 text-center"
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
      >
        Yay!! I knew you'd say yes ❤️
      </motion.h2>

      <motion.div
        className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/30"
        style={{ padding: "20px" }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date Picker */}
          <div>
            <label className="block text-white text-lg font-semibold mb-2">
              Choose our date 📅
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              className={`w-full px-4 py-3 rounded-xl bg-white/30 border-2 ${
                errors.date ? "border-red-400" : "border-white/40"
              } text-gray-800 placeholder-gray-500 focus:outline-none focus:border-pink-400 transition-colors`}
            />
            {errors.date && (
              <motion.p
                className="text-red-300 text-sm mt-1"
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
              >
                {errors.date}
              </motion.p>
            )}
          </div>

          {/* Food Selection */}
          <div>
            <label className="block text-white text-lg font-semibold mb-4">
              What should we eat? 🍕
            </label>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 ">
              {foodOptions?.map((food) => (
                <button
                  key={food.value}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      food: food.value,
                    }))
                  }
                  className={`
          relative overflow-hidden rounded-2xl
          border-4 transition-all duration-300
          ${
            formData.food === food.value
              ? "border-pink-400 scale-105 shadow-xl shadow-pink-500/30"
              : "border-transparent hover:scale-105"
          }
        `}
                >
                  <img
                    src={food.image}
                    alt={food.label}
                    className="w-full h-28 object-cover"
                  />

                  <div className="absolute inset-0 bg-black/25" />

                  <span
                    className="
            absolute bottom-2 left-1/2
            -translate-x-1/2
            text-white font-bold
            bg-black/40 backdrop-blur-sm
            px-3 py-1 rounded-full
          "
                  >
                    {food.label}
                  </span>
                </button>
              ))}
            </div>

            {errors.food && (
              <p className="text-red-300 text-sm mt-2">{errors.food}</p>
            )}
          </div>

          {/* Time Selection */}
          <div>
            <label className="block text-white text-lg font-semibold mb-2 select-none">
              What time should we meet? ⏰
            </label>
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl bg-white/30 border-2 ${
                errors.time ? "border-red-400" : "border-white/40"
              } text-gray-800 focus:outline-none focus:border-pink-400 transition-colors`}
            >
              {timeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.time && (
              <motion.p
                className="text-red-300 text-sm mt-1"
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
              >
                {errors.time}
              </motion.p>
            )}
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            style={{ marginTop: "20px" }}
            className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-bold rounded-xl shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Confirm Date ❤️
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
}

// Section 3: Success Screen
function SuccessScreen({ formData, onReset }) {
  const [randomGif, setRandomGif] = useState(0);
  const [randomMessage, setRandomMessage] = useState("");

  const gifs = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Z3czF4aWMyMHlkMXZ3OXB0OXVxZmZtOXVxZmZtOXVxZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/MDJ9IbxxvDUQM/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcWJxMGd5cjF3czF4aWMyMHlkMXZ3OXB0OXVxZmZtOXVxZmZtOXVxZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26FLdmIp6wJr91JAI/giphy.gif",
    "https://media.tenor.com/4DiFwww6548AAAAi/kitty.gif",
    "https://media1.tenor.com/m/5ot5ADGxJdAAAAAd/hello.gif",
    "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExanVsd2lsa2NnbTQ5cHdncm0xc2E4djlmbnUydXV5ZzdnZ2ltNXc0dCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/LR5GeZFCwDRcpG20PR/giphy.gif",
  ];

  const [availableGifs, setAvailableGifs] = useState(gifs.map((_, i) => i));
  const getRandomGif = () => {
    if (availableGifs.length === 0) {
      const reset = gifs.map((_, i) => i);
      setAvailableGifs(reset);

      return reset[Math.floor(Math.random() * reset.length)];
    }

    const randomIndex = Math.floor(Math.random() * availableGifs.length);

    const selected = availableGifs[randomIndex];

    setAvailableGifs(availableGifs.filter((_, i) => i !== randomIndex));

    return selected;
  };
  const messages = [
    "Mission Successful 😎",
    "Best decision ever ❤️",
    "You won't regret this! 🎉",
    "Get ready for an amazing time! 💕",
    "This is going to be epic! 🌟",
  ];

  useEffect(() => {
    setRandomGif(getRandomGif());
    setRandomMessage(messages[Math.floor(Math.random() * messages.length)]);

    // Confetti celebration
    const duration = 3000;
    const end = Date.now() + duration;

    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ff69b4", "#ff1493", "#ff6b6b", "#ffd700"],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ff69b4", "#ff1493", "#ff6b6b", "#ffd700"],
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getFoodEmoji = (food) => {
    const foodEmojis = {
      pizza: "🍕",
      burger: "🍔",
      sushi: "🍣",
      pasta: "🍝",
      tacos: "🌮",
      icecream: "🍦",
      chocolate: "🍫",
      surprise: "🎁",
    };
    return foodEmojis[food] || "🍽️";
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="text-center"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", delay: 0.2 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-bounce select-none">
          It's a Date! 🎉❤️
        </h1>

        <motion.p
          className="text-2xl md:text-3xl text-pink-200 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {randomMessage}
        </motion.p>
      </motion.div>

      <motion.div
        className="
    w-full
    max-w-5xl

    bg-white/10
    backdrop-blur-2xl

    rounded-[32px]

    p-6 md:p-8

    border border-white/20

    shadow-[0_20px_60px_rgba(255,105,180,0.25)]

    mb-8
  "
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
          Our Date Is Official 💕✨
        </h3>

        {/* GIF / IMAGE */}
        <div
          className="relative overflow-hidden rounded-3xl mb-8"
          style={{ padding: "10px" }}
        >
          <img
            src={Mamuimage}
            alt="Cute Romantic GIF"
            className="
        w-full
        h-[250px]
        sm:h-[350px]
        md:h-[450px]

        object-cover

        rounded-3xl

        shadow-2xl
      "
          />

          <div
            className="
        absolute
        inset-0

        bg-gradient-to-t
        from-black/70
        via-transparent
        to-transparent
      "
          />

          <div
            className="
            w-full
            overflow-hidden
            text-center
        absolute
        bottom-4
        left-1/2
        -translate-x-1/2

        
       

        px-6
        py-3

        rounded-full

        text-white
        font-bold
        text-lg
      "
          >
            ❤️ Date Confirmed ❤️
          </div>
        </div>

        {/* DETAILS */}
        <div className="grid gap-4" style={{ padding: "10px" }}>
          <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl">
            <span className="text-white text-lg">📅 Date</span>
            <span className="text-white font-bold">
              {formatDate(formData.date)}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl">
            <span className="text-white text-lg">🍕 Food</span>
            <span className="text-white font-bold">
              {getFoodEmoji(formData.food)}{" "}
              {formData.food.charAt(0).toUpperCase() + formData.food.slice(1)}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl">
            <span className="text-white text-lg">⏰ Time</span>
            <span className="text-white font-bold">{formData.time}</span>
          </div>
        </div>
      </motion.div>

      <div className="">
        <img
          src="C:\Users\rushd\OneDrive\Desktop\Assessments\Mamu Date App\Date app\src\assets\WhatsApp Image 2026-06-18 at 10.03.53 PM.jpeg"
          alt=""
        />
      </div>

      {/* GIF Section */}
      <motion.div
        className="mb-8 rounded-2xl overflow-hidden shadow-2xl border-4 border-pink-400/50"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <img
          src={gifs[randomGif]}
          alt="Celebration GIF"
          className="w-64 h-64 md:w-80 md:h-80 object-cover"
        />
      </motion.div>

      <motion.button
        onClick={onReset}
        style={{ padding: "20px" }}
        className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Plan Another Date 💕
      </motion.button>
    </motion.div>
  );
}

// Loading Screen Component
function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 via-rose-300 to-purple-400">
      <motion.div
        className="text-6xl"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ❤️
      </motion.div>
    </div>
  );
}

// Main App Component
function App() {
  const [currentScreen, setCurrentScreen] = useState("loading");
  const [formData, setFormData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Show loading screen for a moment
    const timer = setTimeout(() => {
      setIsLoading(false);
      setCurrentScreen("landing");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleYesClick = () => {
    setCurrentScreen("form");
  };

  const handleFormSubmit = (data) => {
    setFormData(data);
    setCurrentScreen("success");
  };

  const handleReset = () => {
    setFormData(null);
    setCurrentScreen("landing");
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-rose-300 to-purple-400 relative overflow-hidden">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {currentScreen === "landing" && (
          <LandingPage key="landing" onYesClick={handleYesClick} />
        )}
        {currentScreen === "form" && (
          <DateForm key="form" onSubmit={handleFormSubmit} />
        )}
        {currentScreen === "success" && (
          <SuccessScreen
            key="success"
            formData={formData}
            onReset={handleReset}
          />
        )}
      </AnimatePresence>
      {/* <div style={{padding:"5px"}} className="bg-[#273338] text-gray-300 text-center py-4">
        Developed By @Rushwan Syed
      </div> */}
    </div>
  );
}

export default App;
