<div align="center">

# 💱 Forex Trading Roadmap

**A free, structured learning path for new forex traders**

[![Live demo](https://img.shields.io/badge/demo-live-success?logo=vercel&logoColor=white)](https://fxroadmap.vercel.app)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-blue)

![Forex Trading Roadmap screenshot](docs/screenshot.png)

</div>

Six stages of modules, each with curated free courses, videos, tools and books, plus a progress tracker.

## 📚 What it covers

1. **Foundations & Basics**: introduction to forex, market terminology, trading platforms, fundamental concepts
2. **Technical Analysis**: chart patterns, candlestick patterns, technical and advanced indicators, price action
3. **Fundamental Analysis**: economic reports, central bank policy
4. **Trading Strategies**
5. **Risk Management**
6. **Trading Psychology**

## ✨ Features

- Expandable modules with linked learning resources
- Overall progress counter as you tick off modules, saved in your browser between visits
- Single static page with no build step or dependencies

## 🚀 Run locally

```bash
git clone https://github.com/Patric-svg/fxroadmap.git
cd fxroadmap
python -m http.server 8000
```

Then open http://localhost:8000/forex.html. You can also double-click `forex.html`.

## ☁️ Deploy

The site is deployed on Vercel. `vercel.json` serves `forex.html` at the root URL, so no build settings are needed: import the repo in Vercel, keep the framework preset as **Other**, and deploy.

## 📁 Project structure

```text
forex.html    # roadmap content
style.css     # styles
main.js       # module toggles and progress tracking
vercel.json   # serves forex.html at /
docs/         # screenshot
```

## 🛠️ Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| Live site root shows **404 NOT_FOUND** | Vercel looks for `index.html` | Keep `vercel.json` in the repo, or open `/forex.html` directly |
| Page loads without styling | `style.css` path changed or file renamed | Keep `forex.html`, `style.css` and `main.js` in the same folder |
| Progress resets after reload | Browser storage blocked (private window or strict privacy settings), or site data was cleared | Use a normal window and allow site data for fxroadmap.vercel.app |
| "Resources" buttons do nothing | `main.js` failed to load or has an error | Open the browser console (F12) and check for errors or a 404 on `main.js` |
| A resource link is broken | External site moved the page | Open an issue or update the link in `forex.html` |

## 🗺️ Roadmap

- [x] Save progress between visits with `localStorage`
- [ ] Dark mode
- [ ] Search across modules

## ⚠️ Disclaimer

This project is for education only. Nothing here is financial advice, and trading carries risk.

## 📄 License

Released under the [MIT License](LICENSE).
