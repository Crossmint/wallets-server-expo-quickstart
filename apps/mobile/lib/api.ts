const baseApiUrl = process.env.EXPO_PUBLIC_SERVER_API_BASE_URL ?? "";

if (!baseApiUrl) {
  throw new Error("EXPO_PUBLIC_SERVER_API_BASE_URL is not set");
}

export type SendResponse = {
  transactionId: string;
};

export const createTransaction = async (
  walletAddress: string,
  amount: string,
  token: string,
  recipient: string
) => {
  const response = await fetch(`${baseApiUrl}/api/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ walletAddress, amount, token, recipient }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Failed to send transaction");
  }

  return response.json() as Promise<SendResponse>;
};
