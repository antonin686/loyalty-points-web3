# Loyalty Points Backend

A simple Express.js backend that interacts with the LoyaltyPoints smart contract.

## Features

- Get user point balances
- Add points to users (owner only)
- Redeem points (users can redeem their own points)
- Get contract owner information

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp env.example .env
   ```
   
   Then edit `.env` with your values:
   - `RPC_URL`: Your Ethereum RPC endpoint (Infura, Alchemy, etc.)
   - `CONTRACT_ADDRESS`: Your deployed contract address
   - `PRIVATE_KEY`: Private key of the contract owner (for adding points)

3. **Deploy your smart contract:**
   - Deploy the `loyalty-points.sol` contract to your chosen network
   - Copy the deployed contract address to your `.env` file

4. **Start the server:**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### GET `/`
- **Description:** Health check and basic info
- **Response:** Server status and contract address

### GET `/balance/:address`
- **Description:** Get point balance for a user
- **Parameters:** `address` - Ethereum address
- **Response:** User's point balance

### POST `/add-points`
- **Description:** Add points to a user (owner only)
- **Body:** 
  ```json
  {
    "userAddress": "0x...",
    "amount": 100
  }
  ```

### POST `/redeem-points`
- **Description:** Redeem points (user must provide their private key)
- **Body:**
  ```json
  {
    "amount": 50,
    "userPrivateKey": "0x..."
  }
  ```

### GET `/owner`
- **Description:** Get contract owner address
- **Response:** Contract owner address

## Example Usage

```bash
# Get balance
curl http://localhost:3000/balance/0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6

# Add points (requires owner private key in .env)
curl -X POST http://localhost:3000/add-points \
  -H "Content-Type: application/json" \
  -d '{"userAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6", "amount": 100}'

# Redeem points
curl -X POST http://localhost:3000/redeem-points \
  -H "Content-Type: application/json" \
  -d '{"amount": 50, "userPrivateKey": "0x..."}'
```

## Security Notes

- Never commit your `.env` file to version control
- The private key in `.env` is for the contract owner (to add points)
- Users redeeming points must provide their own private key
- Consider implementing proper authentication in production

## Dependencies

- **express**: Web framework
- **ethers**: Ethereum library for smart contract interaction
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
