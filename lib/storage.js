import { v4 as uuidv4 } from 'uuid';

const TWEETS_KEY = 'evidence_hub_tweets';
const ARTICLES_KEY = 'evidence_hub_articles';

// Initialize with sample data if in browser
const initializeData = () => {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(TWEETS_KEY)) {
    localStorage.setItem(TWEETS_KEY, JSON.stringify([
      {
        id: uuidv4(),
        tweetUrl: 'https://x.com/sample',
        author: '@SampleUser',
        content: 'This is a sample tweet documenting evidence.',
        date: '2024-01-15',
      },
    ]));
  }

  if (!localStorage.getItem(ARTICLES_KEY)) {
    localStorage.setItem(ARTICLES_KEY, JSON.stringify([
      {
        id: uuidv4(),
        articleUrl: 'https://example.com/article',
        title: 'Sample Article Title',
        source: 'Example News',
        date: '2024-01-15',
        description: 'This is a sample article documenting evidence.',
      },
    ]));
  }
};

initializeData();

// Tweet Operations
export const getTweets = () => {
  if (typeof window === 'undefined') return [];
  const tweets = localStorage.getItem(TWEETS_KEY);
  return tweets ? JSON.parse(tweets) : [];
};

export const addTweet = (tweet) => {
  if (typeof window === 'undefined') return;
  const tweets = getTweets();
  const newTweet = {
    id: uuidv4(),
    ...tweet,
  };
  tweets.unshift(newTweet);
  localStorage.setItem(TWEETS_KEY, JSON.stringify(tweets));
};

export const deleteTweet = (id) => {
  if (typeof window === 'undefined') return;
  const tweets = getTweets();
  const filtered = tweets.filter(tweet => tweet.id !== id);
  localStorage.setItem(TWEETS_KEY, JSON.stringify(filtered));
};

export const getTweetsCount = () => {
  return getTweets().length;
};

// Article Operations
export const getArticles = () => {
  if (typeof window === 'undefined') return [];
  const articles = localStorage.getItem(ARTICLES_KEY);
  return articles ? JSON.parse(articles) : [];
};

export const addArticle = (article) => {
  if (typeof window === 'undefined') return;
  const articles = getArticles();
  const newArticle = {
    id: uuidv4(),
    ...article,
  };
  articles.unshift(newArticle);
  localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
};

export const deleteArticle = (id) => {
  if (typeof window === 'undefined') return;
  const articles = getArticles();
  const filtered = articles.filter(article => article.id !== id);
  localStorage.setItem(ARTICLES_KEY, JSON.stringify(filtered));
};

export const getArticlesCount = () => {
  return getArticles().length;
};
