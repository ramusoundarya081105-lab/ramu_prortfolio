# RAMU SOUNDARYA R — IoT & Full Stack Developer Portfolio

LIVE LINK:https://ramuprortfolio.vercel.app/

A responsive, glassmorphism-styled personal engineering portfolio built with **React**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, and **Lucide React**.

It showcases IoT & Embedded Systems prototypes, Full Stack web applications, internship experience, achievements, certifications, and an illustrative 3D hardware-to-cloud system architecture scene (`IoT Sensors → ESP32 → Wi-Fi → Cloud → Backend API → Database → Web Dashboard`).

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS
- **3D & Animations:** Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion
- **Icons & Typography:** Lucide React, Space Grotesk, Inter, JetBrains Mono

---

## Folder Structure

```text
├── public/
│   ├── images/
│   │   ├── profile.jpg               # Original profile photograph
│   │   ├── projects/                 # Project photos / screenshots
│   │   ├── certificates/             # Internship & course certificate images
│   │   └── achievements/             # Medal, trophy, and Project Expo photos
│   └── resume.pdf                    # Place your resume PDF here
├── src/
│   ├── components/                   # Modular UI & 3D scene components
│   ├── data/
│   │   └── portfolioData.js          # Single source of truth for all content
│   ├── styles/
│   │   └── index.css                 # Tailwind directives & glassmorphism styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── vite.config.js
```

---

## Installation & Local Development

### Prerequisites
- Node.js 18+ and npm

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Replacing Images & Documents

1. **Profile Photograph:**
   - Replace `public/images/profile.jpg` with your updated photo (recommended 4:5 vertical portrait ratio).
   - If you change the filename, update `personal.profilePhoto` in `src/data/portfolioData.js`.

2. **Resume PDF:**
   - Place your PDF resume at `public/resume.pdf`.
   - The **Download Resume** buttons in the Hero and Contact sections automatically detect `/resume.pdf` and trigger a download.

3. **Project Screenshots / Hardware Photos:**
   - Add project images inside `public/images/projects/` matching the filenames configured in `src/data/portfolioData.js`:
     - `healthcare-monitoring.jpg`
     - `esp32-bus-overload.jpg`
     - `women-safety.jpg`
     - `smart-water-dispenser.jpg`
     - `esp8266-dht11.jpg`
     - `iot-data-pipeline.jpg`
     - `custom-portrait-marketplace.jpg`
     - `ai-resume-analyzer.jpg`

4. **Certificates & Achievements Photos:**
   - Add Project Expo / medal / trophy photo at `public/images/achievements/project-expo-jj.jpg`.
   - Add certificate images inside `public/images/certificates/`:
     - `iot-internship-cert.jpg`
     - `iot-course-cert.jpg`
     - `web-dev-internship-cert.jpg`
     - `vlsi-workshop.jpg`
   - Once an image exists, clicking it opens a full-screen preview modal.

---

## Editing Content & Projects

All portfolio content is centralized in **`src/data/portfolioData.js`**. You can update:

- **Personal details & links:** `personal.name`, `personal.mainTitle`, `personal.social.github`, `personal.social.linkedin`, `personal.availability.show`
- **About & Skills:** `about`, `skillCategories`
- **Projects:** Add, remove, or update entries in `projects` (set `githubIsPlaceholder: false` once you add your real repository URL, and add `liveDemoUrl` when hosted)
- **Internships & Education:** `internships`, `education`
- **Achievements & Contact:** `achievements`, `contact` (`contact.email`, `contact.formEndpoint`)

> **Contact Form Note:** By default `contact.formEndpoint` is empty (`""`) so the form never fakes message delivery. To enable live submissions without writing a custom backend, create a free form endpoint (e.g., Formspree) and paste its URL into `contact.formEndpoint`.

---

## Deployment

### Deploy on Vercel
1. Push your repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
4. Click **Deploy**.

### Deploy on Netlify
1. Push your repository to GitHub.
2. Create a new site at [app.netlify.com](https://app.netlify.com) from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy site**.
