# 🌊 ShoreSquad - Beach Cleanup Community App

**Rally your crew, track weather, and hit the next beach cleanup with our dope map app!**

ShoreSquad is a mobile-first web application designed to mobilize young people to participate in beach cleanups. Using interactive maps, real-time weather tracking, and social features, ShoreSquad makes eco-action fun and connected.

---

## 📋 Table of Contents

- [Features](#-features)
- [Brand Identity](#-brand-identity)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [JavaScript Features](#-javascript-features)
- [UX Design Principles](#-ux-design-principles)
- [Technologies](#-technologies)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## ✨ Features

### Core Features
- **Interactive Map** - Discover beach cleanups near you with Leaflet.js
- **Weather Tracking** - Real-time weather forecasts for better planning
- **Event Management** - Browse, filter, and join beach cleanup events
- **Geolocation** - Find events near your current location
- **Social Integration** - Share events and mobilize your crew
- **Offline Support** - Service Worker enables offline browsing

### User Engagement
- Mobile-optimized responsive design
- Intuitive navigation and CTAs
- Real-time event notifications
- Community participant tracking
- Weather-based recommendations

---

## 🎨 Brand Identity

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Ocean Blue | `#0077BE` | Primary buttons, links |
| Vibrant Teal | `#06D6A0` | CTAs, accents |
| Sandy Gold | `#FFD60A` | Highlights, badges |
| Deep Navy | `#1A1A2E` | Text, backgrounds |
| White | `#FFFFFF` | Clean, modern look |
| Light Gray | `#F5F5F5` | Section backgrounds |

### Design System
- **Border Radius**: 8px (modern, friendly)
- **Typography**: System fonts (performance-optimized)
- **Spacing**: 1rem base unit (scalable)
- **Shadows**: Subtle, consistent elevations
- **Animations**: Smooth transitions (respects prefers-reduced-motion)

---

## 📁 Project Structure

```
shoresquad/
├── index.html              # HTML5 boilerplate
├── css/
│   └── styles.css          # Main stylesheet (responsive)
├── js/
│   ├── app.js              # Main application logic
│   └── sw.js               # Service Worker for offline support
├── package.json            # Dependencies & scripts
├── .gitignore              # Git ignore rules
├── README.md               # This file
└── .prettierrc             # Code formatting rules
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ (for development server)
- Modern browser with ES6+ support
- Git (for version control)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/shoresquad.git
cd shoresquad
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```
This opens ShoreSquad at `http://localhost:8080`

---

## 🛠️ JavaScript Features

### Performance Optimizations
- **Lazy Loading** - Images load only when visible (IntersectionObserver)
- **Debouncing** - Search input debounced for efficiency
- **Caching Strategy** - Service Worker implements cache-first approach
- **Bundle Size** - No heavy frameworks (Vanilla JS + Leaflet only)

### Interactivity
- **Geolocation API** - Access user location with fallback error handling
- **Event Delegation** - Efficient DOM event management
- **LocalStorage** - Persistent user preferences
- **Web Share API** - Native sharing with fallback copy-to-clipboard

### APIs & Integrations
- **Leaflet.js** - Interactive mapping library
- **OpenWeatherMap API** - Weather data integration (ready for API key)
- **Geolocation API** - Browser location services
- **Service Worker API** - Offline functionality

### Code Quality
- Clear separation of concerns
- Modular functions with single responsibilities
- Comprehensive comments and documentation
- Error handling and user feedback

---

## 🎯 UX Design Principles

### 1. Mobile-First Responsive Design
- Touch-friendly buttons (48px minimum)
- Flexible grid layouts
- Optimized viewport settings
- Responsive typography

### 2. Accessibility (WCAG AA)
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast colors (7:1 ratio)
- Focus indicators for interactive elements
- Prefers-reduced-motion support

### 3. Usability
- Clear information hierarchy
- Intuitive navigation patterns
- Consistent visual language
- Immediate feedback for actions
- Fast loading times (< 3s target)

### 4. Inclusivity
- Language support ready
- Color-blind friendly palette
- Screen reader compatible
- No reliance on color alone
- Alternative text for images

### 5. Performance
- Minimal critical path
- Lazy loading strategy
- Optimized assets
- Service Worker caching
- Efficient DOM manipulation

---

## 💻 Technologies

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Application logic
- **Leaflet.js** - Map functionality

### Build & Development
- **Live Server** - Development server with live reload
- **npm** - Package management
- **Git** - Version control

### APIs & Services
- **OpenWeatherMap API** - Weather data
- **Geolocation API** - User location
- **Service Workers** - Offline support

---

## 👨‍💻 Development

### Running the Development Server
```bash
npm run dev
```

### Code Formatting
```bash
npm run format
```

### Project Configuration Files

#### `.prettierrc`
```json
{
  "singleQuote": true,
  "trailingComma": "es5",
  "tabWidth": 2,
  "semi": true
}
```

#### `live-server` Configuration
Edit `package.json` scripts section:
```json
"dev": "live-server --port=8080 --no-css-inject"
```

### Environment Variables
Create `.env` file for sensitive data:
```
WEATHER_API_KEY=your_openweathermap_key
MAP_API_KEY=your_mapbox_key
```

---

## 🌐 Deployment

### GitHub Pages
```bash
# Push to gh-pages branch
git subtree push --prefix . origin gh-pages
```

### Netlify
```bash
# Connect repository and set build command
# No build needed - static site deployment
```

### Vercel
- Connect GitHub repository
- Deploy with zero configuration

### Firebase Hosting
```bash
firebase deploy
```

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Guidelines
- Follow the existing code style
- Add comments for complex logic
- Test across devices/browsers
- Update documentation
- Keep commits atomic and descriptive

---

## 📱 Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android 90+

---

## 📜 License

ShoreSquad is licensed under the MIT License - see LICENSE file for details.

---

## 🌟 Future Roadmap

- [ ] User authentication system
- [ ] Event creation by community members
- [ ] Real-time notifications
- [ ] Environmental impact tracking
- [ ] Social media integration
- [ ] Photo gallery from cleanups
- [ ] Leaderboards & gamification
- [ ] Multi-language support
- [ ] Native mobile apps (React Native)

---

## 📞 Support & Contact

- **Email**: support@shoresquad.com
- **Issues**: [GitHub Issues](https://github.com/yourusername/shoresquad/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/shoresquad/discussions)

---

## 🙏 Acknowledgments

- Inspired by the need for youth engagement in environmental conservation
- Built with love for our oceans and beaches 🌊
- Special thanks to the open-source community

---

**Made with 💚 for cleaner beaches everywhere**
