## 🌊 ShoreSquad - Quick Setup Guide

### 📦 Installation

```bash
# Install dependencies
npm install
```

### 🚀 Running the App

```bash
# Start development server (auto-opens in browser)
npm start

# Or run without auto-open
npm run dev
```

The app will be available at: **http://localhost:8080**

---

### 🔑 API Configuration

To enable real weather data, add your OpenWeatherMap API key:

1. Get a free API key: https://openweathermap.org/api
2. Open `js/app.js`
3. Find line: `weatherApiKey: 'YOUR_OPENWEATHERMAP_API_KEY'`
4. Replace with your actual key

---

### 📁 File Overview

| File | Purpose |
|------|---------|
| `index.html` | Main page structure |
| `css/styles.css` | Responsive styling & brand colors |
| `js/app.js` | Maps, weather, events, interactions |
| `js/sw.js` | Service Worker for offline |
| `package.json` | Dependencies & scripts |

---

### ✨ Features Ready to Use

- ✅ **Interactive Map** - Click "Find Me" to locate events
- ✅ **Weather Forecast** - Shows 5-day forecast
- ✅ **Event Discovery** - Browse and join cleanups
- ✅ **Event Sharing** - Share with your crew
- ✅ **Offline Support** - Works without internet
- ✅ **Mobile Optimized** - Fully responsive design
- ✅ **Accessible** - Works with screen readers

---

### 🎨 Customization

**Change Colors**: Edit CSS variables in `css/styles.css` (lines 8-17)

```css
:root {
    --primary-color: #0077BE;      /* Ocean Blue */
    --secondary-color: #06D6A0;    /* Vibrant Teal */
    --accent-color: #FFD60A;       /* Sandy Gold */
    --dark-color: #1A1A2E;         /* Deep Navy */
    /* ... more colors ... */
}
```

**Add Events**: Edit sample data in `js/app.js` (line ~180) in `loadEventsData()` function

---

### 🔗 Next Steps

1. **Backend API**: Replace sample events with real API calls
2. **User Auth**: Add login/signup system
3. **Database**: Store events and users
4. **Notifications**: Add push notifications
5. **Mobile App**: Convert to React Native

---

### 📝 Git Commands

```bash
# Check status
git status

# View history
git log --oneline

# Make changes and commit
git add .
git commit -m "Your message here"

# Push to remote (after setting up)
git push origin master
```

---

### 🌐 Deployment

**Ready to deploy to:**
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

No build step needed - this is a static site!

---

### 💡 Tips

- Use browser DevTools to test mobile view (F12 → Toggle Device Toolbar)
- Check accessibility with Lighthouse (DevTools → Lighthouse)
- Test without internet to see Service Worker offline mode
- Share events using the browser's native Share API

---

### 📞 Need Help?

- Check `README.md` for full documentation
- Review `PROJECT_ANALYSIS.md` for architecture details
- See inline comments in `js/app.js` for code explanations

---

**Happy coding! 🌊 Let's make beaches cleaner together! ♻️**
