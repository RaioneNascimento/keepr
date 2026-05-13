<div align="center">
  <h1>🎮 Keepr</h1>
  <p><strong>Your retro game collection, organized.</strong></p>
  <p>Web and mobile app for retro game collectors — with real market data and rarity info built in.</p>
  <br/>
  <a href="[https://keepr.dev.br](https://keepr-puce.vercel.app/)"><strong>🌐 keepr.dev.br</strong></a>
  <br/><br/>

  ![Status](https://img.shields.io/badge/status-in%20development-yellow)
  ![Stack](https://img.shields.io/badge/stack-React%20%7C%20React%20Native%20%7C%20NestJS-blue)
</div>

---

## 📱 Screenshots

<div align="center">
  <img src="./src/assets/images/slide.png" width="780" alt="Slide de telas" />
</div>

---

## 🕹 The Problem

Most retro game collectors manage their collections on spreadsheets.

After talking to several collectors, I noticed a common pattern: they struggle to track what they own, what each item is worth today, and how rare a specific variant actually is. A spreadsheet can list items — but it can't tell you if your Dreamcast is a Japanese launch unit or how much your SNES cartridge is going for on the market right now.

**Keepr was built to fix that.**

---

## ✨ What Keepr Does

- 📋 **Collection management** — catalog your consoles and games with full details
- 🏆 **Rarity badges** — items are classified by rarity (Épico, Lendário, and more)
- 💰 **Market pricing** — integration with [PriceCharting](https://www.pricecharting.com) to show real-time market value for each item *(in development)*
- 🔍 **Variant info** — integration with [Console Variations](https://consolevariations.com) to identify regional variants and rarity *(in development)*
- 🌙 **Dark mode** — because collectors deserve good UX too
- 📱 **Cross-platform** — available on web and mobile (React Native)

---

## 🏗 Architecture Overview

```
keepr/
├── web        → React (Vite)
├── mobile     → React Native (Expo)
└── api        → NestJS (REST API)
```

The backend follows a **modular architecture** — each domain (users, collections, items, integrations) lives in its own module with clear boundaries, making it easy to scale or swap out individual pieces without touching the rest of the system.

---

## 🔌 Integrations

| Service | Purpose | Status |
|---|---|---|
| [PriceCharting](https://www.pricecharting.com) | Market value for games and consoles | 🚧 In development |
| [Console Variations](https://consolevariations.com) | Regional variants and rarity data | 🚧 In development |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Web | React / Vite / TypeScript |
| Mobile | React Native / Expo / TypeScript |
| API | NestJS / TypeScript |
| Database | PostgreSQL |

---

## 🗺 Next steps

- [ ] PriceCharting integration
- [ ] Console Variations integration
- [ ] Public launch at keepr.dev.br

---

## 💭 Why I built this

I'm a retro game collector myself. After a while managing a growing collection on spreadsheets, I felt the gap and decided to build the tool I actually wanted to use.

Keepr is a real product solving a real problem — not a tutorial project.

> The source code is private. This repository exists to document and present the product.

---

## 📬 Contact

**Raione Nascimento** — [linkedin.com/in/raionenascimento](https://linkedin.com/in/raionenascimento)
