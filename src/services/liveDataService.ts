interface LivePriceUpdate {
  contractAddress: string;
  tokenId: string;
  price: number;
  volume24h: number;
  change24h: number;
  timestamp: number;
}

interface WebSocketMessage {
  type: 'price_update' | 'volume_update' | 'collection_stats';
  data: any;
}

class LiveDataService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private subscribers: Map<string, (data: any) => void> = new Map();
  private isConnected = false;

  constructor() {
    this.connect();
  }

  private connect() {
    try {
      // In a real implementation, this would connect to a WebSocket endpoint
      // For demo purposes, we'll simulate WebSocket behavior
      this.simulateWebSocket();
    } catch (error) {
      console.error('WebSocket connection failed:', error);
      this.handleReconnect();
    }
  }

  private simulateWebSocket() {
    // Simulate WebSocket connection for demo
    this.isConnected = true;
    this.reconnectAttempts = 0;

    // Simulate periodic price updates
    setInterval(() => {
      if (this.isConnected) {
        this.simulatePriceUpdate();
      }
    }, 5000);

    console.log('Live data service connected (simulated)');
  }

  private simulatePriceUpdate() {
    const mockUpdate: LivePriceUpdate = {
      contractAddress: '0xbc4ca0eda7647a8ab7c2061c2e118a18a936f13d',
      tokenId: '1234',
      price: 45.2 + (Math.random() - 0.5) * 2, // ±1 ETH volatility
      volume24h: 1250 + (Math.random() - 0.5) * 200,
      change24h: (Math.random() - 0.5) * 10, // ±5% change
      timestamp: Date.now()
    };

    this.notifySubscribers('price_update', mockUpdate);
  }

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
      
      console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts})`);
      
      setTimeout(() => {
        this.connect();
      }, delay);
    } else {
      console.error('Max reconnection attempts reached');
      this.isConnected = false;
    }
  }

  public subscribe(key: string, callback: (data: any) => void) {
    this.subscribers.set(key, callback);
  }

  public unsubscribe(key: string) {
    this.subscribers.delete(key);
  }

  private notifySubscribers(type: string, data: any) {
    this.subscribers.forEach((callback, key) => {
      try {
        callback({ type, data });
      } catch (error) {
        console.error(`Error notifying subscriber ${key}:`, error);
      }
    });
  }

  public subscribeToNFT(contractAddress: string, tokenId: string, callback: (update: LivePriceUpdate) => void) {
    const key = `${contractAddress}:${tokenId}`;
    this.subscribe(key, (message: WebSocketMessage) => {
      if (message.type === 'price_update') {
        const update = message.data as LivePriceUpdate;
        if (update.contractAddress === contractAddress && update.tokenId === tokenId) {
          callback(update);
        }
      }
    });
  }

  public subscribeToCollection(contractAddress: string, callback: (data: any) => void) {
    const key = `collection:${contractAddress}`;
    this.subscribe(key, (message: WebSocketMessage) => {
      if (message.type === 'collection_stats') {
        callback(message.data);
      }
    });
  }

  public getConnectionStatus(): boolean {
    return this.isConnected;
  }

  public disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.isConnected = false;
    this.subscribers.clear();
  }

  // Periodic API polling as fallback
  public startPolling(contractAddress: string, tokenId: string, callback: (data: any) => void, interval: number = 30000) {
    const pollData = async () => {
      try {
        // In a real implementation, this would make API calls to get live data
        const mockData = {
          price: 45.2 + (Math.random() - 0.5) * 2,
          volume24h: 1250 + (Math.random() - 0.5) * 200,
          change24h: (Math.random() - 0.5) * 10,
          timestamp: Date.now()
        };
        
        callback(mockData);
      } catch (error) {
        console.error('Polling error:', error);
      }
    };

    // Initial call
    pollData();

    // Set up interval
    const intervalId = setInterval(pollData, interval);

    // Return cleanup function
    return () => clearInterval(intervalId);
  }
}

export default LiveDataService;