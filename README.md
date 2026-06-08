<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=timeGradient&height=250&section=header&text=Happy%20Best%20Friend's%20Day!&fontSize=50&animation=fadeIn&fontAlignY=35&desc=A%20Special%20Interactive%20Surprise%20For%20Your%20Bestie&descAlignY=55&descAlign=50" width="100%" />
</div>

<h2 align="center">✨ A Heartfelt Journey Crafted with Code ✨</h2>

<div align="center">
  <p><i>A beautiful, emotional, and interactive web experience designed to celebrate an incredible bond! 💛</i></p>

  <img src="https://img.shields.io/badge/Made_with-Love-ff69b4.svg?style=for-the-badge&logo=heart&logoColor=white" />
  <img src="https://img.shields.io/badge/Developer-Akshat_Vats-blue.svg?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Next.js-Black?style=for-the-badge&logo=next.js&logoColor=white" />
</div>

<br>

<div align="center">
  <marquee behavior="scroll" direction="left" scrollamount="10">
    <font size="4">🎉 Friendship isn't a big thing, it's a million little things! 🌟 Thanks for always being there! 💖</font>
  </marquee>
</div>

---

<details open>
  <summary><b>📖 About This Project</b></summary>
  <br>
  This project is a deeply personalized and fully interactive way to celebrate Friendship. It transcends the boundaries of a standard static website by offering a nostalgic, gamified journey packed with beautiful animations, an engaging memory game, and a fireworks display of confetti! 🎉
  
  The core philosophy behind this application is that the best gifts are the ones you experience. From the moment the user clicks "Start", they are immersed in a seamless, cinematic progression of components that trigger nostalgia and appreciation. The UI is built entirely around creating an emotional connection, utilizing fluid transitions, blur effects, dynamic backgrounds, and gentle micro-animations.
  
  <br><br>
  <b>Developer:</b> <i>Akshat Vats</i> 🚀
</details>

<details>
  <summary><b>🔄 Interactive Workflow</b></summary>
  <br>
  Curious about how the application flows from start to finish? The surprise is orchestrated through a precise sequence of screens:

  ```mermaid
  graph TD;
      A[Intro Screen] -->|User clicks Start| B[Memory Game];
      B -->|Match all 6 pairs| C[Secret Letter];
      B -->|Click Can't Solve| C;
      C -->|Read Letter & Continue| D[Grand Finale];
      D -->|Confetti & Message| E[End of Surprise];
  ```

  1. **Intro Screen:** Greets the user with an animated heart and a warm message, hiding the true nature of the surprise until they click the magical "Start" button.
  2. **Memory Game:** A customized matching game. The user must find matching pairs of friendship symbols (like 🤝, 💕, ✨). It features 3D flip animations and dynamic move tracking!
  3. **The Secret Letter:** Once the game is successfully completed, the screen unlocks a beautifully formatted letter alongside a memorable photograph. The paragraphs fade in gently, allowing the user to absorb the emotions.
  4. **Grand Finale Celebration:** The journey concludes with an explosive Canvas Confetti celebration, thanking the bestie for their unconditional love and support.
</details>

<details>
  <summary><b>🎮 Detailed Feature List</b></summary>
  <br>
  <ul>
    <li><b>1️⃣ Heartwarming Intro 💌:</b> A beautiful entrance animation that sets the perfect mood, featuring rotating elements and animated text gradients.</li>
    <li><b>2️⃣ Memory Game 🧩:</b> A fun, interactive tile-matching game. It includes an "Ahh...can't solve" emergency bypass button to instantly flip the cards and advance the story if the user gets stuck.</li>
    <li><b>3️⃣ The Secret Letter 📝:</b> A personalized, deeply emotional letter animated line-by-line next to your favorite memory. The layout is fully responsive, looking stunning on both mobile phones and wide desktop screens.</li>
    <li><b>4️⃣ Grand Finale Celebration 🎊:</b> A fireworks display of confetti utilizing `canvas-confetti` and a sweet concluding message celebrating your incredible bond!</li>
  </ul>
</details>

<details>
  <summary><b>🛠️ Tech Stack</b></summary>
  <br>
  Engineered to ensure flawlessly smooth 60fps animations and a modern web experience:
  <ul>
    <li>⚛️ <b>Next.js 15</b> – Super-fast React framework handling the component mounting and asset optimization.</li>
    <li>🎨 <b>Tailwind CSS v4</b> – Gorgeous, responsive styling using dynamic utility classes for glassmorphism and gradient effects.</li>
    <li>🎞️ <b>Motion (Framer)</b> – Provides the fluid, transitional UI animations, complex keyframes, and orchestrated page transitions.</li>
    <li>🖼️ <b>Canvas Confetti</b> – Because every celebration needs a dramatic, highly optimized confetti cannon!</li>
  </ul>
</details>

---

## 🚀 Experience The Magic Locally

Want to run this surprise on your own machine? Follow these step-by-step instructions:

```bash
# 1. Clone the repository to your local system
git clone https://github.com/akaAkshat246/friendship-day-surprise.git

# 2. Enter the project directory
cd friendship-day-surprise

# 3. Install all necessary dependencies
npm install

# 4. Start the development server ✨
npm run dev
```

Once the server is running, open your web browser and navigate to: 👉 **[http://localhost:3000](http://localhost:3000)**

---

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=timeGradient&height=100&section=footer&animation=fadeIn" width="100%" />
</div>
