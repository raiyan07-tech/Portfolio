# 🐉 Md Raiyan Iqbal • Draconic Portfolio

An aesthetic dark-dragon-themed personal portfolio built with React 19, Tailwind CSS v4, Lucide Icons, and Vite. Designed with an obsidian black, draconic gold, and ethereal azure blue flame visual palette.

---

## ✨ Features

- **Draconic Visual Theme**: Deep obsidian black background (`#050508`), glowing golden embers (`#ffd700`, `#d4af37`), and ethereal blue dragonfire (`#00d4ff`, `#38bdf8`).
- **Interactive Particle System**: Custom HTML5 Canvas rendering floating golden sparks and azure dragon flames drifting across the screen.
- **Ornate Framed Profile Picture**: Raiyan's portrait framed inside a celestial draconic ring with pulsing auric glow and rotating rune markers.
- **Interactive Domain Links**:
  - **Explore my LinkedIn**: [linkedin.com/in/md-raiyan-iqbal-120546401](https://linkedin.com/in/md-raiyan-iqbal-120546401)
  - **Explore my GitHub**: [github.com/raiyan07-tech](https://github.com/raiyan07-tech)
  - **Explore my X (Twitter)**: [x.com/MdRaiyanIqbal](https://x.com/MdRaiyanIqbal)
  - **Direct Email Dispatch**: [mdraiyaniqbal097@gmail.com](mailto:mdraiyaniqbal097@gmail.com)
- **Full Credentials & Certifications**:
  - *Introduction to Generative AI* (Code: 10557708)
  - *Introduction to Prompt Engineering with GitHub Copilot* (Code: 10589109)
  - *Fundamentals of DevOps on AWS* (Code: 10612202)
- **Academic Chronicle**: B.Tech CSE at Aliah University (2024–2028) & Albany Hall Public School.
- **Interactive Contact & Portal**: Real-time IST Kolkata clock, copy-to-clipboard for email/phone, and interactive dispatch form.
- **Zero Projects Section**: As requested, kept focused on profile, skills, credentials, and links.

---

## 🚀 How to Deploy to Vercel

### Option 1: Via GitHub (Recommended)

1. **Initialize and push to your GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: initial draconic portfolio"
   git branch -M main
   git remote add origin https://github.com/raiyan07-tech/portfolio.git
   git push -u origin main
   ```
2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com) and log in.
   - Click **"Add New Project"** -> **"Import Git Repository"**.
   - Select your repository `portfolio`.
   - Vercel automatically detects **Vite** preset (Build command: `npm run build`, Output directory: `dist`).
   - Click **Deploy**! 🚀

### Option 2: Direct CLI Deployment

1. Run the Vercel CLI directly from this project folder:
   ```bash
   npx vercel
   ```
2. Follow the prompt instructions (Link to existing project: No, Project name: `raiyan-portfolio`, etc.).
3. To deploy directly to production:
   ```bash
   npx vercel --prod
   ```

---

## 🛠️ Local Development

```bash
# Install dependencies (already completed)
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```
