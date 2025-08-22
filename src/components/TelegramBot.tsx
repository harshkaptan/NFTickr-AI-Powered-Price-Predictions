import React, { useState } from 'react';
import { MessageCircle, Send, Bot, User, CheckCircle, Zap, Settings, Copy } from 'lucide-react';

const TelegramBot: React.FC = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Welcome to NFT Price Oracle Bot! 🤖 Send me an NFT image or name to get AI-powered price predictions.',
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        sender: 'bot',
        text: `🔍 Analyzing "${inputMessage}"...\n\n💎 <b>Bored Ape #1234</b>\n💰 Current: 45.2 ETH\n📈 30-day prediction: 48.5 ETH (+7.3%)\n🎯 Confidence: 85%\n\n✨ Want detailed analysis? Visit our web app!`,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1500);
  };

  const copyBotUsername = () => {
    navigator.clipboard.writeText('@NFTPriceOracleBot');
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      {/* Bot Info Card */}
      <div className="bg-white rounded-3xl neu-shadow overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-6 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                <MessageCircle className="h-10 w-10" />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2">Telegram Bot</h3>
                <p className="text-white/80 text-lg">Connect with @NFTPriceOracleBot</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-green-500/20 px-4 py-2 rounded-full border border-green-400/30">
                <CheckCircle className="h-5 w-5 text-green-300" />
                <span className="font-bold">Online</span>
              </div>
              <button 
                onClick={copyBotUsername}
                className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full transition-colors border border-white/30"
              >
                <Copy className="h-4 w-4" />
                <span className="font-semibold">Copy Username</span>
              </button>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="h-96 overflow-y-auto p-6 space-y-4 bg-opensea-50">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md px-6 py-4 rounded-2xl ${
                message.sender === 'user' 
                  ? 'bg-gradient-to-r from-nft-primary to-nft-secondary text-white' 
                  : 'bg-white text-opensea-800 neu-shadow border border-opensea-200'
              }`}>
                <div className="flex items-center space-x-2 mb-2">
                  {message.sender === 'bot' ? (
                    <Bot className="h-5 w-5 text-nft-primary" />
                  ) : (
                    <User className="h-5 w-5 text-white" />
                  )}
                  <span className="text-sm font-bold opacity-90">
                    {message.sender === 'bot' ? 'NFT Oracle Bot' : 'You'}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: message.text }}></p>
                <p className="text-xs opacity-60 mt-2">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-opensea-200 bg-white">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type NFT name or upload image..."
              className="flex-1 px-6 py-4 border-2 border-opensea-200 rounded-2xl focus:ring-2 focus:ring-nft-primary focus:border-nft-primary transition-all font-medium neu-shadow-inset"
            />
            <button
              onClick={handleSendMessage}
              className="px-8 py-4 bg-gradient-to-r from-nft-primary to-nft-secondary text-white rounded-2xl hover:shadow-glow transition-all font-bold flex items-center space-x-2"
            >
              <Send className="h-5 w-5" />
              <span>Send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Setup Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl neu-shadow p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-nft-accent to-purple-600 rounded-2xl">
              <Settings className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-2xl font-bold text-opensea-900">Bot Setup</h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 bg-opensea-50 rounded-2xl border border-opensea-200">
              <div className="w-8 h-8 bg-nft-primary text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
              <div>
                <p className="font-bold text-opensea-800">Create Bot</p>
                <p className="text-opensea-600 text-sm">Message @BotFather on Telegram</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-4 bg-opensea-50 rounded-2xl border border-opensea-200">
              <div className="w-8 h-8 bg-nft-primary text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
              <div>
                <p className="font-bold text-opensea-800">Get Token</p>
                <p className="text-opensea-600 text-sm">Save bot token for API integration</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-4 bg-opensea-50 rounded-2xl border border-opensea-200">
              <div className="w-8 h-8 bg-nft-primary text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
              <div>
                <p className="font-bold text-opensea-800">Deploy</p>
                <p className="text-opensea-600 text-sm">Set up webhook for real-time messaging</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl neu-shadow p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-nft-success to-green-600 rounded-2xl">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-2xl font-bold text-opensea-900">Bot Features</h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-2xl border border-green-200">
              <div className="w-2 h-2 bg-nft-success rounded-full"></div>
              <span className="text-opensea-700 font-semibold">Image Analysis</span>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-2xl border border-blue-200">
              <div className="w-2 h-2 bg-nft-primary rounded-full"></div>
              <span className="text-opensea-700 font-semibold">Text Search</span>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-2xl border border-purple-200">
              <div className="w-2 h-2 bg-nft-accent rounded-full"></div>
              <span className="text-opensea-700 font-semibold">Price Predictions</span>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-2xl border border-yellow-200">
              <div className="w-2 h-2 bg-nft-warning rounded-full"></div>
              <span className="text-opensea-700 font-semibold">Real-time Updates</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TelegramBot;