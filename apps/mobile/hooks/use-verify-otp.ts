import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useWalletEmailSigner } from "@crossmint/client-sdk-react-native-ui";

export const useVerifyOTP = () => {
  const { verifyOtp } = useWalletEmailSigner();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (otpCode: string) => {
      await verifyOtp(otpCode);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["walletBalance"] });
    },
  });
};
