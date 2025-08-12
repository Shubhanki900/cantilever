# Cantilever News 📰

A modern, responsive news website built with HTML, CSS, and JavaScript. Stay informed with the latest news from around the world with an intuitive, user-friendly interface.

## 🌟 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **User Authentication**: Login and registration system with localStorage
- **News Filtering**: Filter news by categories (Technology, Health, Business, etc.)
- **Search Functionality**: Search for specific news topics
- **Article Bookmarking**: Save articles for later reading (requires login)
- **Sorting Options**: Sort by latest, popularity, or relevancy
- **Share Articles**: Share news articles using Web Share API or copy to clipboard
- **Modern UI**: Clean, modern design with smooth animations
- **Accessibility**: Screen reader friendly with proper ARIA labels
- **PWA Ready**: Service worker support for future offline functionality

## 🚀 Getting Started

### Prerequisites

- A modern web browser
- VS Code (recommended) with Live Server extension
- Optional: News API key from [NewsAPI.org](https://newsapi.org/) for real news data

### Installation

1. **Clone or download the project**
   ```bash
   git clone https://github.com/yourusername/cantilever-news.git
   cd cantilever-news
   ```

2. **Open in VS Code**
   ```bash
   code .
   ```

3. **Install recommended VS Code extensions**
   - Live Server
   - HTML CSS Support
   - JavaScript (ES6) code snippets
   - Prettier - Code formatter

4. **Run the project**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - The website will open in your default browser

### API Configuration (Optional)

To use real news data instead of sample data:

1. Sign up for a free API key at [NewsAPI.org](https://newsapi.org/)
2. Open `js/news.js`
3. Replace `YOUR_NEWS_API_KEY` with your actual API key
4. The application will automatically use real news data

## 📁 Project Structure

```
cantilever-news/
│
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # Custom styles and animations
├── js/
│   ├── main.js            # Application initialization
│   ├── auth.js            # Authentication functionality
│   ├── news.js            # News fetching and display
│   └── utils.js           # Utility functions
├── assets/
│   └── images/            # Image assets (placeholder)
├── README.md              # Project documentation
└── .gitignore            # Git ignore file
```

## 🎨 Customization

### Colors and Styling
- Modify `css/styles.css` to change colors, fonts, and animations
- The project uses Tailwind CSS classes for rapid styling
- Custom CSS is used for specific components and animations

### News Categories
Add or modify news categories in `index.html`:
```html
<select id="categoryFilter">
    <option value="your-category">Your Category</option>
</select>
```

### Sample News Data
Modify the sample news data in `js/news.js` to add more articles or change existing ones.

## 🔧 Features in Detail

### Authentication System
- User registration with validation
- Secure login (localStorage based for demo)
- Password strength validation
- User session management

### News Management
- Category-based filtering
- Real-time search functionality
- Multiple sorting options
- Article bookmarking for logged-in users

### User Interface
- Responsive grid layout
- Smooth hover animations
- Modal dialogs
- Loading states
- Toast notifications
- Accessibility features

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Features

- HTML sanitization to prevent XSS
- Input validation
- CSRF protection considerations
- Secure password handling guidelines

## 📈 Performance Optimizations

- Debounced search functionality
- Lazy loading for images
- Efficient DOM manipulation
- CSS animations over JavaScript animations
- Intersection Observer for scroll animations

## 🌐 Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://yourusername.github.io/cantilever-news`

### Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: (none needed for static site)
3. Set publish directory: `/`
4. Deploy automatically on push

### Vercel
1. Import your GitHub repository
2. Configure as a static site
3. Deploy with zero configuration

## 🚀 Future Enhancements

- [ ] Real backend authentication
- [ ] Database integration
- [ ] Progressive Web App (PWA) features
- [ ] Dark mode toggle
- [ ] Email notifications
- [ ] Social media integration
- [ ] Comments system
- [ ] Advanced search filters
- [ ] Infinite scrolling
- [ ] Offline reading capabilities

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Font Awesome](https://fontawesome.com/) for icons
- [Unsplash](https://unsplash.com/) for sample images
- [News API](https://newsapi.org/) for news data

## 📞 Support

If you have any questions or need help with setup, please create an issue in the repository or contact the development team.

## 🔗 Links

- [Live Demo](https://your-demo-link.com)
- [Documentation](https://your-docs-link.com)
- [API Documentation](https://newsapi.org/docs)

---

Made with ❤️ by [Your Name]