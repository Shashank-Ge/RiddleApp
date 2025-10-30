# 🧩 Random Riddle App

A beautiful React.js application that displays random riddles with an attractive, modern UI. Challenge your mind with fun riddles fetched from a live API!

## ✨ Features

- **Random Riddles**: Fetch fresh riddles from the Riddles API
- **Beautiful UI**: Modern gradient design with smooth animations
- **Interactive**: Show/hide answers with smooth transitions
- **Responsive**: Works perfectly on desktop and mobile devices
- **Loading States**: Elegant loading spinner while fetching riddles
- **Error Handling**: Graceful error handling with retry functionality

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the App

Start the development server:

```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

### Building for Production

Create a production build:

```bash
npm run build
```

## 🎨 UI Features

- **Gradient Backgrounds**: Beautiful purple-to-blue gradient theme
- **Glass Morphism**: Modern frosted glass effect on cards
- **Smooth Animations**: Hover effects, loading animations, and transitions
- **Floating Elements**: Animated emoji decorations
- **Responsive Design**: Optimized for all screen sizes

## 🔧 Project Structure

```
riddle-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── RiddleCard.js
│   │   ├── RiddleCard.css
│   │   ├── LoadingSpinner.js
│   │   └── LoadingSpinner.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🌐 API Integration

This app uses the [Riddles API](https://riddles-api-eight.vercel.app/funny) to fetch random riddles.

**API Endpoint**: `https://riddles-api-eight.vercel.app/funny`

**Response Format**:
```json
{
  "riddle": "Question text here...",
  "answer": "Answer text here..."
}
```

## 🎯 How to Use

1. **Get New Riddle**: Click the "New Riddle" button to fetch a random riddle
2. **Show Answer**: Click "Show Answer" to reveal the solution
3. **Hide Answer**: Click "Hide Answer" to hide the solution again
4. **Try Again**: If there's an error, click "Try Again" to retry

## 🎨 Customization

### Colors
The app uses a gradient color scheme. You can customize colors in the CSS files:
- Primary gradient: `#667eea` to `#764ba2`
- Secondary gradient: `#f093fb` to `#f5576c`

### Fonts
The app uses Google Fonts (Poppins). You can change the font in `public/index.html` and update the CSS accordingly.

### Animations
All animations are defined in the respective CSS files and can be customized by modifying the `@keyframes` rules.

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Riddles provided by [Riddles API](https://riddles-api-eight.vercel.app/funny)
- Icons and emojis for enhanced user experience
- Google Fonts for beautiful typography