# 🗺️ Routewise - AI Route Optimization Platform

An intelligent route planning application powered by Ola Krutrim MCP that helps users optimize their travel routes, discover unique places, and get personalized travel recommendations.

## ✨ Features

- 🤖 AI-powered route optimization using Ola Krutrim MCP
- 💬 Chat-based interface for natural interaction
- 🗺️ Real-time map integration (Mapbox ready)
- 📍 Unique place discovery along routes
- ⏱️ Time and distance estimation
- 🎯 Quick action shortcuts
- 📱 Responsive design

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Mapbox API token (optional, for map features)
- Ola Krutrim MCP access

### Installation

  DEFAULT_CENTER: [77.2090, 28.6139],
  DEFAULT_ZOOM: 10
};
\`\`\`

5. Start the development server:
\`\`\`bash
npm start
\`\`\`

The app will open at `http://localhost:3000`

## 📁 Project Structure

\`\`\`
routewise/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx
│   │   ├── Message.jsx
│   │   ├── LoadingIndicator.jsx
│   │   ├── QuickActions.jsx
│   │   ├── ChatInput.jsx
│   │   └── MapPanel.jsx
│   ├── services/            # API and business logic
│   │   ├── KrutrimService.js
│   │   └── MapService.js
│   ├── config/              # Configuration
│   │   └── config.js
│   ├── App.jsx              # Main app component
│   ├── index.js             # Entry point
│   └── index.css            # Global styles
├── public/
├── package.json
└── README.md
\`\`\`

## 🛠️ Technologies

- **React** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Ola Krutrim MCP** - AI route optimization
- **Mapbox GL JS** - Map integration (ready to implement)

## 🔧 Configuration

### Krutrim MCP Setup

Update the `KrutrimService.js` to connect to your Krutrim MCP server:

\`\`\`javascript
export const KrutrimService = {
  async optimizeRoute(userMessage, conversationHistory) {
    // Add your Krutrim MCP configuration here
  }
};
\`\`\`

### Mapbox Integration

To enable full map features:

1. Get a Mapbox token from https://www.mapbox.com/
2. Update `config.js` with your token
3. Implement map initialization in `MapService.js`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Ola Krutrim for AI capabilities
- Mapbox for mapping services
- React community for excellent tools
\`\`\`

---

## 📁 File: `.gitignore`

\`\`\`
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# production
/build

# misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

npm-debug.log*
yarn-debug.log*
yarn-error.log*

# IDE
.vscode/
.idea/

# Environment variables
.env
\`\`\`