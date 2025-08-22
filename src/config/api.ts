// API Configuration
export const API_CONFIG = {
  openSea: {
    baseURL: 'https://api.opensea.io/api/v1',
    apiKey: import.meta.env.REACT_APP_OPENSEA_API_KEY || '7a124ad097704ae1989da20eaced36b6',
  },
  gemini: {
    baseURL: 'https://generativelanguage.googleapis.com/v1beta',
    apiKey: import.meta.env.REACT_APP_GEMINI_API_KEY || 'AIzaSyAUXq8TXDgMBxk0DOKhwnl_tiPODHOZVy4',
  },
  telegram: {
    botToken: import.meta.env.REACT_APP_TELEGRAM_BOT_TOKEN || '7028572038:AAGbNgGKoqpPQckjUoiG40tto_VVFuHKDGI',
    webhookURL: import.meta.env.REACT_APP_TELEGRAM_WEBHOOK_URL || '',
  },
};

// Environment variables validation
export const validateAPIKeys = () => {
  const missing = [];
  
  if (!API_CONFIG.openSea.apiKey) {
    missing.push('REACT_APP_OPENSEA_API_KEY');
  }
  
  if (!API_CONFIG.gemini.apiKey) {
    missing.push('REACT_APP_GEMINI_API_KEY');
  }
  
  if (!API_CONFIG.telegram.botToken) {
    missing.push('REACT_APP_TELEGRAM_BOT_TOKEN');
  }
  
  if (missing.length > 0) {
    console.warn('Missing API keys:', missing.join(', '));
  }
  
  return missing.length === 0;
};

// Popular NFT collections for testing
export const POPULAR_COLLECTIONS = [
  {
    name: 'Bored Ape Yacht Club',
    slug: 'boredapeyachtclub',
    contractAddress: '0xbc4ca0eda7647a8ab7c2061c2e118a18a936f13d',
  },
  {
    name: 'CryptoPunks',
    slug: 'cryptopunks',
    contractAddress: '0xb47e3cd837ddf8e4c57f05d70ab865de6e193bbb',
  },
  {
    name: 'Mutant Ape Yacht Club',
    slug: 'mutant-ape-yacht-club',
    contractAddress: '0x60e4d786628fea6478f785a6d7e704777c86a7c6',
  },
  {
    name: 'Azuki',
    slug: 'azuki',
    contractAddress: '0xed5af388653567af2f388e6224dc7c4b3241c544',
  },
];

// Rate limiting configuration
export const RATE_LIMITS = {
  openSea: {
    requestsPerSecond: 4,
    requestsPerMinute: 240,
  },
  gemini: {
    requestsPerSecond: 2,
    requestsPerMinute: 60,
  },
  telegram: {
    requestsPerSecond: 30,
    requestsPerMinute: 1800,
  },
};