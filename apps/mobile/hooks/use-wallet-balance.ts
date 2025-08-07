import { useQuery } from "@tanstack/react-query";
import { useWallet } from "@crossmint/client-sdk-react-native-ui";

export const useWalletBalance = () => {
  const { wallet } = useWallet();

  return useQuery({
    queryKey: ["walletBalance", wallet?.address],
    queryFn: async () => {
      if (!wallet) return null;
      const balances = await wallet.balances(["usdc"]);
      return balances.usdc?.amount || "0.00";
    },
    enabled: !!wallet,
  });
};
