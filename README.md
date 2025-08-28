# NFT Analytics Dashboard - Advanced NFT Market Analysis Platform

A comprehensive NFT analytics platform that provides advanced market analysis, price predictions, and real-time data visualization. Features include OpenSea API integration, machine learning models for price predictions, and live market data feeds.

## 🚀 Features

- **NFT URL Analysis**: Paste OpenSea URLs with auto-suggestions for popular collections
- **Contract Address Lookup**: Direct contract address and token ID input with examples
- **Price Predictions**: Get future price predictions with confidence scores
- **Live Data Feeds**: Real-time price updates and market data
- **Real-time Data**: Integration with OpenSea API for current market data
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Multiple Analysis Methods**: Support for URL analysis and contract address lookup
- **Advanced Charts**: Interactive charts with multiple ML model comparisons

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **AI/ML**: Multiple ML models (XGBoost, LSTM, Random Forest, ARIMA) for price predictions
- **Blockchain Data**: OpenSea API for NFT market data
- **Live Data**: WebSocket connections for real-time updates
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📋 Prerequisites

Before running this application, you'll need to obtain API keys from:

1. **OpenSea API**: [Request API Key](https://docs.opensea.io/reference/request-an-api-key)
2. **Google Gemini API**: [Get API Key](https://ai.google.dev/) (Optional for enhanced predictions)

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
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 📊 How It Works

### 1. NFT Analysis Process
- **URL Input**: Users can paste OpenSea URLs with auto-suggestions
- **Contract Lookup**: Direct contract address and token ID input
- **Data Retrieval**: System fetches current market data from OpenSea
- **ML Processing**: Multiple ML models analyze trends and generate predictions

### 2. Price Prediction Algorithm
- **Historical Analysis**: Examines past price movements
- **Trait Analysis**: Considers NFT rarity and trait combinations
- **Market Sentiment**: Factors in collection performance
- **Confidence Scoring**: Provides confidence levels for predictions

### 3. Live Data Features
- **Real-time Updates**: WebSocket connections for live price feeds
- **Market Monitoring**: Continuous monitoring of collection performance
- **Interactive Charts**: Real-time chart updates with live data
- **Price Alerts**: Visual indicators for significant price movements

## 🎯 Usage Examples

### Web Interface
1. **URL Analysis**: Paste an OpenSea URL or select from popular examples
2. **Contract Lookup**: Enter contract address and token ID or use provided examples
3. View current price and future predictions
4. Analyze different timeframes (1M, 3M, 6M, 1Y)
5. Monitor live price updates and market data

### Popular NFT Examples
- **CryptoPunks**: 0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB
- **Bored Ape Yacht Club**: 0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D
- **Azuki**: 0xED5AF388653567Af2F388E6224dC7C4b3241C544
- **Mutant Ape Yacht Club**: 0x60e4d786628fea6478f785a6d7e704777c86a7c6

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
```

### Build for Production
```bash
npm run build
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

### Live Data Integration
- **WebSocket Connections**: Real-time price and volume updates
- **Polling Fallback**: Periodic API calls when WebSocket unavailable
- **Data Caching**: Efficient data management and caching
- **Error Recovery**: Automatic reconnection and error handling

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
- **Image Analysis**: AI-powered NFT image recognition (Coming Soon)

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
- Test with the provided examples and mock data
- Verify all API keys are correctly configured

## 🎉 Acknowledgments

- OpenSea for providing NFT market data
- Machine Learning libraries for prediction models
- WebSocket technology for real-time data
- React and Tailwind CSS communities