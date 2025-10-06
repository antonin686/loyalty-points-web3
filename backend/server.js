const express = require('express');
const cors = require('cors');
const { ethers } = require('ethers');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Smart contract configuration
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS || '0x...'; // Replace with your deployed contract address
const RPC_URL = process.env.RPC_URL || 'http://localhost:8545'; // Replace with your RPC URL
const PRIVATE_KEY = process.env.PRIVATE_KEY || ''; // Replace with your private key

// Contract ABI (Application Binary Interface)
const CONTRACT_ABI = [
  "function addPoints(address _user, uint256 _amount) external",
  "function redeemPoints(uint256 _amount) external",
  "function checkBalance(address _user) external view returns (uint256)",
  "function owner() public view returns (address)",
  "event PointsAdded(address indexed user, uint256 amount)",
  "event PointsRedeemed(address indexed user, uint256 amount)"
];

// Initialize provider and wallet
let provider, wallet, contract;

try {
  provider = new ethers.JsonRpcProvider(RPC_URL);
  if (PRIVATE_KEY) {
    wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, wallet);
  } else {
    contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
  }
} catch (error) {
  console.error('Error initializing blockchain connection:', error.message);
}

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Loyalty Points API', 
    status: 'running',
    contractAddress: CONTRACT_ADDRESS
  });
});

// Get user's point balance
app.get('/balance/:address', async (req, res) => {
  try {
    const { address } = req.params;
    
    if (!ethers.isAddress(address)) {
      return res.status(400).json({ error: 'Invalid Ethereum address' });
    }

    const balance = await contract.checkBalance(address);
    res.json({ 
      address, 
      balance: balance.toString(),
      message: 'Balance retrieved successfully' 
    });
  } catch (error) {
    console.error('Error getting balance:', error);
    res.status(500).json({ 
      error: 'Failed to get balance',
      details: error.message 
    });
  }
});

// Add points to a user (owner only)
app.post('/add-points', async (req, res) => {
  try {
    const { userAddress, amount } = req.body;

    if (!userAddress || !amount) {
      return res.status(400).json({ error: 'userAddress and amount are required' });
    }

    if (!ethers.isAddress(userAddress)) {
      return res.status(400).json({ error: 'Invalid Ethereum address' });
    }

    if (amount <= 0) {
      return res.status(400).json({ error: 'Amount must be greater than 0' });
    }

    if (!wallet) {
      return res.status(500).json({ error: 'Wallet not configured. Please set PRIVATE_KEY in environment variables.' });
    }

    const tx = await contract.addPoints(userAddress, amount);
    await tx.wait();

    res.json({ 
      success: true,
      transactionHash: tx.hash,
      userAddress,
      amount,
      message: 'Points added successfully' 
    });
  } catch (error) {
    console.error('Error adding points:', error);
    res.status(500).json({ 
      error: 'Failed to add points',
      details: error.message 
    });
  }
});

// Redeem points (user calls this themselves)
app.post('/redeem-points', async (req, res) => {
  try {
    const { amount, userPrivateKey } = req.body;

    if (!amount || !userPrivateKey) {
      return res.status(400).json({ error: 'amount and userPrivateKey are required' });
    }

    if (amount <= 0) {
      return res.status(400).json({ error: 'Amount must be greater than 0' });
    }

    // Create wallet from user's private key
    const userWallet = new ethers.Wallet(userPrivateKey, provider);
    const userContract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, userWallet);

    const tx = await userContract.redeemPoints(amount);
    await tx.wait();

    res.json({ 
      success: true,
      transactionHash: tx.hash,
      amount,
      message: 'Points redeemed successfully' 
    });
  } catch (error) {
    console.error('Error redeeming points:', error);
    res.status(500).json({ 
      error: 'Failed to redeem points',
      details: error.message 
    });
  }
});

// Get contract owner
app.get('/owner', async (req, res) => {
  try {
    const owner = await contract.owner();
    res.json({ 
      owner,
      message: 'Contract owner retrieved successfully' 
    });
  } catch (error) {
    console.error('Error getting owner:', error);
    res.status(500).json({ 
      error: 'Failed to get contract owner',
      details: error.message 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Loyalty Points API server running on port ${PORT}`);
  console.log(`📋 Contract Address: ${CONTRACT_ADDRESS}`);
  console.log(`🔗 RPC URL: ${RPC_URL}`);
  console.log(`👤 Wallet configured: ${wallet ? 'Yes' : 'No'}`);
});
