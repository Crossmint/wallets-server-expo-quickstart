<div align="center">
<img width="200" alt="Crossmint Logo" src="https://github.com/user-attachments/assets/8b617791-cd37-4a5a-8695-a7c9018b7c70" />
<br>
<br>
<h1>Wallets Server + Expo Quickstart</h1>

<div align="center">
<a href="https://docs.crossmint.com/introduction/platform/wallets">Docs</a> | <a href="https://github.com/crossmint">See all quickstarts</a>
</div>

<br>
<br>
</div>

<div align="center">
<img src="docs/assets/screen1.png" alt="Email Auth" width="200" />
<img src="docs/assets/screen2.png" alt="Main View" width="200" />
<img src="docs/assets/screen3.png" alt="Send View" width="200" />
</div>

## Introduction

Create and interact with Crossmint wallets creating all transactions on server side and using the Expo React Native client to sign with a non-custodial signer.

This quickstart uses Crossmint Auth and uses your email as a signer for your wallet.

**Learn how to:**

- Create a Solana wallet with email signer
- View USDC balance
- Create prepare-only transactions on the server
- Sign transactions with email OTP verification on mobile

## Setup

1. Clone the repository and navigate to the project folder:

```bash
git clone https://github.com/crossmint/wallets-server-expo-quickstart.git && cd wallets-server-expo-quickstart
```

2. Install all dependencies:

```bash
pnpm install
```

3. Set up the environment variables:

```bash
# Server environment
cp apps/api/.env.template apps/api/.env

# Mobile environment  
cp apps/mobile/.env.template apps/mobile/.env
```

4. Get a Crossmint client API key from [here](https://docs.crossmint.com/introduction/platform/api-keys/client-side) and add it to the mobile `.env` file. Make sure your API key has the following scopes: `users.create`, `users.read`, `wallets.read`, `wallets.create`, `wallets:transactions.create`, `wallets:transactions.sign`, `wallets:balance.read`, `wallets.fund`.

```bash
EXPO_PUBLIC_CLIENT_CROSSMINT_API_KEY=your_client_api_key
EXPO_PUBLIC_SERVER_API_BASE_URL=http://localhost:3000 # change to your server URL
```

5. Get a Crossmint server API key from [here](https://docs.crossmint.com/introduction/platform/api-keys/server-side) and add it to the server `.env` file. Make sure your API key has the following scopes: `wallets.read` and `wallets:transactions.create`.

```bash
CROSSMINT_API_KEY=your_server_api_key
```

6. Configure your client API key for **Mobile** app type.

7. Run the development servers:

```bash
# Start API server
pnpm api:dev

# Start mobile app (in another terminal)
pnpm mobile:start
```

## Using in production

1. Create a [production API key](https://docs.crossmint.com/introduction/platform/api-keys/client-side) with the following scopes: `users.create`, `users.read`, `wallets.read`, `wallets.create`, `wallets:transactions.create`, `wallets:transactions.sign`, `wallets:balance.read`

2. Configure your API key for **Mobile** app type

## Key Features

- **Server-Side Transactions**: All transaction preparation happens on the server
- **Mobile OTP Signing**: Email-based OTP verification for transaction approval
- **Crossmint Auth**: Native Crossmint authentication in React Native
- **Solana Network**: Native USDC support with custodial wallets
- **Prepare-Only Flow**: Server prepares, mobile approves via email OTP

## Security Flow

1. **Authentication**: User authenticates via Crossmint Auth in React Native
2. **Wallet Creation**: Server creates Solana wallet with email signer
3. **Transaction Preparation**: Server prepares transaction (unsigned)
4. **OTP Approval**: Mobile app approves transaction via email OTP
5. **Broadcast**: Transaction signed and broadcast to Solana
