# 🏥 LIFELINE – Emergency & Healthcare Management System

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2ea44f?style=flat-square)](https://vedantborade.github.io/lifeline-healthcare/) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

> **Design Thinking & Healthcare Engineering Course Project**  
> *"Every Second Matters. Every Life Counts."*

---

## 📌 Project Overview

**LIFELINE** is a modern, responsive, client-side healthcare web application developed using the **5-Stage Design Thinking Methodology** (Empathize, Define, Ideate, Prototype, Test).

During acute medical crises (accidents, cardiac emergencies, maternal transit, or urgent blood shortages), families and first-responders often lose critical minutes during the **"Golden Hour"** navigating fragmented websites, unverified social media posts, or complicated registration portals.

**LIFELINE** solves this by providing a unified, zero-barrier healthcare access portal connecting citizens to:
1. **Voluntary Blood Donors** (categorized by blood group and city).
2. **24/7 Hospital Casualty Desks** with instant GPS driving directions.
3. **Emergency Ambulance Dispatch Hotlines** (Government 108/102 and private ICU transit).
4. **Verified National Emergency Directories** (112, Police, Disaster, Mental Health).
5. **Personal Emergency Profile (ICE - In Case of Emergency)** stored securely in browser `localStorage`.

---

## 🛠️ Technology Stack

- **HTML5:** Semantic structure, accessible cards, and modal dialogs.
- **CSS3:** Custom clinical design system (White background, Medical Crimson Red `#e11d48`, Navy Blue `#1e40af`), micro-animations, and responsive layout.
- **JavaScript (ES6+):** Pure vanilla JavaScript OOP without external framework bloat.
- **LocalStorage API:** 100% offline-ready client-side persistence for donor records and personal medical ICE profiles.
- **Direct Dialing Protocols:** Integrated HTML5 `tel:` protocol allowing mobile phones to auto-dial emergency desks in one tap.
- **Backend / Database / API Keys:** **Zero external dependencies, no server or paid API required.**

---

## 🚀 Key Modules & Features

| Module | Features & Capabilities |
| :--- | :--- |
| **🚨 Home & Emergency Banner** | Prominent persistent 112/108/102 emergency bar, hero section with "Every Second Matters" mission, quick stats counters, and Golden Hour explanation. |
| **🩸 Blood Donor Network** | Filter donors by blood type (`A+`, `A-`, `B+`, `B-`, `O+`, `O-`, `AB+`, `AB-`) and search by city. Register as a donor with form validation (10-digit phone, 18-65 age rule, consent). Safe record deletion with confirmation modal. |
| **🏥 Hospital Finder** | Curated multispecialty and government apex hospitals (AIIMS, Fortis, KEM, Apollo, Manipal, etc.) across major cities. Shows 24/7 casualty desk numbers and opens direct Google Maps GPS directions. |
| **🚑 Ambulance Assistance** | Master national hotline cards for 108 (EMS), 102 (Maternal & Child), and 112 (ERSS). Directory of city ambulance fleets with BLS/ALS equipment capabilities. |
| **📞 Emergency Directory** | One-tap dialing for all major Indian national helplines: 112 (Universal), 108 (Medical), 104 (Health Advisory), 1078 (Disaster NDRF), 1091 (Women), 14567 (Elderly), 14416 (Tele-MANAS), and 1930 (Cyber Fraud). |
| **👤 User Dashboard** | Save personal emergency profile (Name, Blood Group, City, In Case of Emergency Contact). Manage your own registered donor card. "Restore Sample Demo Data" and "Clear All Data" controls. |
| **💡 Design Thinking Showcase** | Complete academic breakdown of all 5 Design Thinking stages + College Viva Exam Defense Q&A accordions. |

---

## ⚠️ Safety & Responsible Design Principles

To comply with medical informatics ethics:
1. **Clear Demonstration Labels:** All sample donor records are explicitly labeled as demonstration data for academic evaluation.
2. **No False Real-Time Claims:** The application does not falsely claim to show live ICU bed counts or automatic GPS ambulance dispatch.
3. **No Delay in Emergencies:** A persistent alert instructs users that in life-threatening situations they should dial **112 or 108 immediately** on their phones rather than waiting for web forms.

---

## 📁 File Structure

```text
lifeline-healthcare/
├── index.html        # Complete Single Page Application (SPA) layout
├── style.css         # Clinical healthcare theme, modals, and responsive styling
├── script.js         # Client-side state engine, search/filter & LocalStorage
└── README.md         # Documentation, run guide & Design Thinking viva guide
```

---

## 💻 How to Run the Project (VS Code & Live Server)

1. Open **Visual Studio Code**.
2. If you don't already have it, install the **Live Server** extension (by Ritwick Dey) from the Extensions tab (`Ctrl + Shift + X`).
3. Open the `lifeline-healthcare` folder in VS Code (`File > Open Folder...`).
4. Right-click [`index.html`](index.html) in the file explorer and click **"Open with Live Server"** (or press `Alt + L, Alt + O`).
5. Your browser will automatically launch `http://127.0.0.1:5500/lifeline-healthcare/index.html`.

*Alternatively, because all scripts and styling are purely client-side, you can also double-click `index.html` directly to open it in Chrome, Edge, Firefox, or Safari!*

---

## 🎓 Design Thinking Defense & Viva Cheat Sheet

When presenting this project in a college viva or design thinking exhibition:

### 1. Stage 1: Empathize
* **Who are we designing for?** Panicking family members, road accident witnesses, and patients in acute need of blood or emergency transit.
* **Key Finding:** In stressful emergencies, users experience high cognitive load. Complicated apps with login screens, captcha codes, and paywalls cause catastrophic delays during the critical "Golden Hour".

### 2. Stage 2: Define (Problem Statement)
> *"How might we build a zero-friction, zero-delay emergency platform that connects citizens to verified medical contacts and voluntary blood donors within 15 seconds without requiring logins?"*

### 3. Stage 3: Ideate
* Adopted high-contrast clinical white, crimson red, and navy blue for high urgency and trust.
* Designed one-tap `tel:` dialing buttons so mobile users don't have to manually memorize or copy-paste numbers.
* Implemented browser `localStorage` for offline resilience.

### 4. Stage 4: Prototype
* Built an interactive Single Page Application (SPA) with tabbed navigation: Blood Donors, Hospitals, Ambulance, Directory, Dashboard, and Design Thinking.

### 5. Stage 5: Test
* Verified form validations (10-digit mobile number, blood group dropdown, age bounds).
* Verified filtering efficiency (instant search results as you type).
* Tested safety modals to confirm accidental deletions are prevented.

---

## 👨‍💻 Viva Presentation Demo Flow (2-Minute Walkthrough)
1. **Show Hero Banner:** Point out the top emergency bar (`112 / 108 / 102`) and click the **"Quick SOS"** button to demonstrate immediate redirect to ambulance hotlines.
2. **Demonstrate Blood Donor Filtering:** Go to **Blood Donors**, select `O-` or search `Pune` / `New Delhi` to show instant real-time filtering.
3. **Register a Donor:** Click **"Register as a Blood Donor"**, fill out sample information, submit, and show the instant toast alert and new card insertion.
4. **Show Hospital GPS Directions:** Go to **Hospital Finder**, click **"Directions"** to demonstrate integration with Google Maps search.
5. **Demonstrate LocalStorage:** Open the browser developer console (`F12 > Application > Local Storage`), show the saved donor data, and navigate to **My Dashboard** to show the user profile.
6. **Open Design Thinking Tab:** Expand the Viva Q&A accordions to answer any theoretical question posed by the examiner!
