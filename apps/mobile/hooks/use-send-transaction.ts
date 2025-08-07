import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useWallet } from "@crossmint/client-sdk-react-native-ui";
import { createTransaction } from "@/lib/api";

export const useSendTransaction = () => {
  const { wallet } = useWallet();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      recipient: string;
      amount: string;
      token: string;
    }) => {
      if (!wallet) {
        throw new Error("Wallet not ready");
      }
      const { recipient, amount, token } = params;
      const { transactionId } = await createTransaction(
        wallet.address,
        amount,
        token,
        recipient
      );

      console.log({ transactionId });

      try {
        console.log("Approving transaction");
        const txResult = await wallet.approve({
          transactionId,
        });
        console.log("Approval Sent");
        return txResult;
      } catch (error) {
        console.log(
          "Approval may require OTP, re-throwing to let UI handle it."
        );
        throw error; // Re-throw the error to be handled by the mutation's onError.
      }
    },
    onSuccess: (data) => {
      if (data) {
        // Only invalidate if the transaction was approved directly (without OTP)
        queryClient.invalidateQueries({ queryKey: ["walletBalance"] });
      }
    },
  });
};
