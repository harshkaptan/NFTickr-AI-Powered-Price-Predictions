# NFT Price Oracle - AI-Powered NFT Price Prediction System

A comprehensive NFT price prediction platform that uses AI agents to analyze NFT images and provide future price predictions. Features include OpenSea API integration, Google Gemini AI for predictions, and Telegram bot functionality.

## 🚀 Features

- **AI-Powered Analysis**: Upload NFT images or search by name for instant analysis
- **Price Predictions**: Get future price predictions with confidence scores
- **Telegram Bot**: Interact with the system through a Telegram bot
- **Real-time Data**: Integration with OpenSea API for current market data
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Multiple Analysis Methods**: Support for both image uploads and text searches

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **AI/ML**: Google Gemini API for image analysis and price predictions
- **Blockchain Data**: OpenSea API for NFT market data
- **Bot Framework**: Telegram Bot API
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📋 Prerequisites

Before running this application, you'll need to obtain API keys from:

1. **OpenSea API**: [Request API Key](https://docs.opensea.io/reference/request-an-api-key)
2. **Google Gemini API**: [Get API Key](https://ai.google.dev/)
3. **Telegram Bot**: Create a bot using [@BotFather](https://t.me/BotFather)

## 🔧 Installation & Setup

1. **Clone and Install**:
   ```bash
   git clone <repository-url>
   cd nft-price-oracle
   npm install
   ```

2. **Environment Configuration**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your API keys:
   ```
   REACT_APP_OPENSEA_API_KEY=your_opensea_api_key
   REACT_APP_GEMINI_API_KEY=your_gemini_api_key
   REACT_APP_TELEGRAM_BOT_TOKEN=your_bot_token
   REACT_APP_TELEGRAM_WEBHOOK_URL=your_webhook_url
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 🤖 Telegram Bot Setup

1. **Create Bot**: Message [@BotFather](https://t.me/BotFather) on Telegram
2. **Get Token**: Save the bot token from BotFather
3. **Set Commands**: Configure these commands in BotFather:
   ```
   start - Start the bot
   help - Show help information
   ```
4. **Webhook Setup**: Deploy your application and set the webhook URL

## 📊 How It Works

### 1. NFT Analysis Process
- **Image Upload**: Users can upload NFT images for AI analysis
- **Text Search**: Search by NFT name or collection
- **Data Retrieval**: System fetches current market data from OpenSea
- **AI Processing**: Gemini AI analyzes trends and generates predictions

### 2. Price Prediction Algorithm
- **Historical Analysis**: Examines past price movements
- **Trait Analysis**: Considers NFT rarity and trait combinations
- **Market Sentiment**: Factors in collection performance
- **Confidence Scoring**: Provides confidence levels for predictions

### 3. Telegram Bot Features
- **Image Analysis**: Send NFT images for instant analysis
- **Text Commands**: Search by typing NFT names
- **Real-time Updates**: Get live price predictions
- **User-friendly Interface**: Simple command-based interaction

## 🎯 Usage Examples

### Web Interface
1. Visit the application in your browser
2. Upload an NFT image or search by name
3. View current price and future predictions
4. Analyze different timeframes (1M, 3M, 6M, 1Y)

### Telegram Bot
```
/start - Initialize the bot
Send an image - Analyze NFT from image
Type "Bored Ape #1234" - Search by name
Type "CryptoPunks" - Analyze collection
```

## 🔒 Security & Rate Limiting

- **API Key Protection**: All sensitive keys are stored in environment variables
- **Rate Limiting**: Built-in rate limiting for all API calls
- **Error Handling**: Comprehensive error handling and user feedback
- **Data Validation**: Input validation for all user interactions

## 🚀 Deployment

### Environment Variables for Production
```
REACT_APP_OPENSEA_API_KEY=your_production_opensea_key
REACT_APP_GEMINI_API_KEY=your_production_gemini_key
REACT_APP_TELEGRAM_BOT_TOKEN=your_production_bot_token
REACT_APP_TELEGRAM_WEBHOOK_URL=https://yourdomain.com/webhook
```

### Build for Production
```bash
npm run build
```

### Deploy Telegram Webhook
After deployment, set your webhook:
```bash
curl -X POST "https://api.telegram.org/bot<BOT_TOKEN>/setWebhook" \
  -d "url=https://yourdomain.com/webhook/telegram"
```

## 📈 API Integration Details

### OpenSea API Usage
- **Asset Search**: Find NFTs by name or collection
- **Price History**: Retrieve historical trading data
- **Collection Stats**: Get floor prices and volume data
- **Trait Analysis**: Access NFT metadata and traits

### Gemini AI Integration
- **Image Analysis**: Identify NFTs from uploaded images
- **Price Prediction**: Generate future price estimates
- **Market Analysis**: Analyze trends and patterns
- **Confidence Scoring**: Provide reliability metrics

### Telegram Bot API
- **Message Handling**: Process text and image messages
- **File Management**: Handle image uploads and downloads
- **Webhook Management**: Real-time message processing
- **User Management**: Track user interactions

## 🎨 UI/UX Features

- **Responsive Design**: Works on all devices
- **Dark/Light Themes**: Beautiful color schemes
- **Smooth Animations**: Engaging micro-interactions
- **Loading States**: Clear feedback during processing
- **Error Handling**: User-friendly error messages

## 📊 Market Data Sources

- **OpenSea**: Primary NFT marketplace data
- **Historical Prices**: Past transaction records
- **Collection Metrics**: Floor prices, volume, trends
- **Trait Rarity**: Metadata and rarity analysis

## 🔮 Future Enhancements

- **Multi-marketplace Support**: Integrate more NFT platforms
- **Advanced ML Models**: Enhanced prediction algorithms
- **Portfolio Tracking**: Track multiple NFT holdings
- **Price Alerts**: Automated notifications
- **Social Features**: Community predictions and insights

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the documentation
- Review API documentation for OpenSea and Gemini
- Test with the provided mock data
- Verify all API keys are correctly configured

## 🎉 Acknowledgments

- OpenSea for providing NFT market data
- Google Gemini for AI capabilities
- Telegram for bot infrastructure
- React and Tailwind CSS communities