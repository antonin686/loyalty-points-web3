# Loyalty Points System

A complete Web3 loyalty points system with a Solidity smart contract and Express.js backend API.

## 📁 Project Structure

```
loyalty-point/
├── smart-contract/
│   └── loyalty-points.sol          # Solidity smart contract
├── backend/
│   ├── server.js                   # Express.js API server
│   ├── package.json                # Node.js dependencies
│   ├── .gitignore                  # Git ignore rules
│   ├── env.example                 # Environment variables template
│   └── README.md                   # Backend setup instructions
└── README.md                       # This file
```

## 🎯 Overview

This project implements a decentralized loyalty points system where:

- **Smart Contract**: Manages loyalty points on the blockchain
- **Backend API**: Provides REST endpoints to interact with the contract
- **Features**: Add points, redeem points, check balances

## 🚀 Quick Start

### 1. Smart Contract

The smart contract (`smart-contract/loyalty-points.sol`) provides:

- **Points Management**: Add and redeem loyalty points
- **Balance Checking**: View user point balances
- **Access Control**: Only owner can add points
- **Events**: Track point transactions

**Key Functions:**
- `addPoints(address user, uint256 amount)` - Owner adds points
- `redeemPoints(uint256 amount)` - User redeems points
- `checkBalance(address user)` - Check user's balance

### 2. Backend API

The Express.js backend (`backend/`) provides REST API endpoints:

- `GET /balance/:address` - Get user's point balance
- `POST /add-points` - Add points to a user (owner only)
- `POST /redeem-points` - Redeem points (user action)
- `GET /owner` - Get contract owner

### 3. Setup Instructions

#### Backend Setup:
```bash
cd backend
npm install
cp env.example .env
# Edit .env with your contract address, RPC URL, and private key
npm run dev
```

#### Smart Contract Deployment:
1. Deploy `loyalty-points.sol` to your chosen network
2. Copy the deployed contract address to `backend/.env`
3. Configure your RPC URL and private key

## 🔧 Configuration

### Environment Variables (backend/.env):
```env
PORT=3000
RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
CONTRACT_ADDRESS=0x...  # Your deployed contract address
PRIVATE_KEY=0x...       # Owner's private key (for adding points)
```

## 📋 API Usage Examples

```bash
# Check user balance
curl http://localhost:3000/balance/0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6

# Add points (owner only)
curl -X POST http://localhost:3000/add-points \
  -H "Content-Type: application/json" \
  -d '{"userAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6", "amount": 100}'

# Redeem points
curl -X POST http://localhost:3000/redeem-points \
  -H "Content-Type: application/json" \
  -d '{"amount": 50, "userPrivateKey": "0x..."}'
```

## 🛡️ Security Considerations

- **Private Keys**: Never commit private keys to version control
- **Environment Variables**: Use `.env` files for sensitive data
- **Access Control**: Only contract owner can add points
- **User Authentication**: Consider implementing proper auth in production

## 🧪 Testing

1. **Deploy Contract**: Deploy to testnet (Sepolia, Goerli, etc.)
2. **Configure Backend**: Set up environment variables
3. **Test Endpoints**: Use the API examples above
4. **Verify Transactions**: Check on blockchain explorer

## 📚 Documentation

- **Smart Contract**: See `smart-contract/loyalty-points.sol` for contract logic
- **Backend API**: See `backend/README.md` for detailed API documentation
- **Environment Setup**: See `backend/env.example` for configuration

## 🔗 Technologies Used

- **Solidity**: Smart contract development
- **Express.js**: Backend API framework
- **Ethers.js**: Ethereum blockchain interaction
- **Node.js**: JavaScript runtime

## 📝 License

MIT License - see individual files for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or issues:
1. Check the documentation in each folder
2. Review the environment configuration
3. Ensure your contract is deployed and accessible
4. Verify your RPC connection and private keys
