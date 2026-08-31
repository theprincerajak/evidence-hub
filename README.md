# Evidence Hub

A modern, fully-functional website to document and share evidence through tweets and articles.

## Features

✅ **Clean Dark Theme** - Orange and black color scheme inspired by the design reference
✅ **Add Tweets** - Submit tweet evidence with URL, author, content, and date
✅ **Add Articles** - Submit article evidence with URL, title, source, date, and description
✅ **Search Functionality** - Filter tweets and articles in real-time
✅ **Responsive Design** - Works perfectly on mobile and desktop
✅ **Local Storage** - All data persists in browser (no backend required)
✅ **Delete Evidence** - Remove tweets or articles with a single click
✅ **Evidence Counter** - Track total documented evidence

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/theprincerajak/evidence-hub.git
   cd evidence-hub
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Run the development server
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:3000`

## Usage

### Home Page
- View total evidence count
- Navigate to Tweets or Articles section

### Tweets Section
- Click "+ ADD TWEET EVIDENCE" to submit a new tweet
- Fill in the tweet URL, author, content, and date
- Search tweets using the search bar
- Click "✕" to delete a tweet

### Articles Section
- Click "+ ADD ARTICLE EVIDENCE" to submit a new article
- Fill in the article URL, title, source, date, and description
- Search articles using the search bar
- Click "✕" to delete an article

## Project Structure

```
evidence-hub/
├── pages/
│   ├── _app.js              # App wrapper
│   ├── _document.js         # HTML document
│   ├── index.js             # Home page
│   ├── tweets/
│   │   └── index.js         # Tweets page
│   └── articles/
│       └── index.js         # Articles page
├── components/
│   ├── Header.js            # Navigation header
│   ├── TweetForm.js         # Tweet submission form
│   ├── ArticleForm.js       # Article submission form
│   ├── TweetCard.js         # Tweet display card
│   ├── ArticleCard.js       # Article display card
│   └── SearchBar.js         # Search input component
├── lib/
│   └── storage.js           # Local storage management
├── styles/
│   └── globals.css          # Global styles
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Technologies Used

- **Next.js** - React framework
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **UUID** - Unique ID generation

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Visit [Vercel](https://vercel.com)
3. Import your repository
4. Click Deploy

### Deploy to other platforms

```bash
npm run build
npm start
```

## Data Storage

All data is stored in the browser's localStorage:
- `evidence_hub_tweets` - Array of tweet objects
- `evidence_hub_articles` - Array of article objects

Data persists across sessions but is local to each browser.

## Future Enhancements

- [ ] Backend database for persistent storage
- [ ] User authentication
- [ ] Export data as PDF/CSV
- [ ] Social sharing features
- [ ] Admin panel
- [ ] Article categorization
- [ ] Tweet threading
- [ ] Dark/Light mode toggle

## License

MIT License - feel free to use this project for any purpose.

## Support

For questions or issues, please create a GitHub issue.
