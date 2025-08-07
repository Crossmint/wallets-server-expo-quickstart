import { useState, useEffect } from "react";
import {
  Alert,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from "react-native";
import {
  useCrossmintAuth,
  useWallet,
  useWalletEmailSigner,
} from "@crossmint/client-sdk-react-native-ui";
import * as Clipboard from "expo-clipboard";
import { useWalletBalance } from "@/hooks/use-wallet-balance";
import { useSendTransaction } from "@/hooks/use-send-transaction";
import { useVerifyOTP } from "@/hooks/use-verify-otp";
import Header from "../components/header";
import WalletCard from "../components/wallet-card";
import SendCard from "../components/send-card";
import SuccessModal from "../components/success-modal";
import OTPModal from "../components/otp-modal";
import { Redirect } from "expo-router";

export default function WalletPage() {
  const { logout, status: authStatus } = useCrossmintAuth();
  const { wallet } = useWallet();
  const { needsAuth, sendEmailWithOtp } = useWalletEmailSigner();

  const [recipientAddress, setRecipientAddress] = useState("");
  const [sendAmount, setSendAmount] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // OTP verification states
  const [isVerifyingOTP, setIsVerifyingOTP] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  const {
    data: usdcBalance,
    isLoading: isBalanceLoading,
    refetch: fetchBalance,
  } = useWalletBalance();
  const {
    mutate: sendTransaction,
    isPending: isSendingTransaction,
    data: transactionResult,
  } = useSendTransaction();
  const { mutate: verify, isPending: isVerifyingCode } = useVerifyOTP();

  useEffect(() => {
    const handleNeedsAuth = async () => {
      if (needsAuth) {
        try {
          await sendEmailWithOtp();
          setIsVerifyingOTP(true);
        } catch (error) {
          console.error("Error sending OTP:", error);
          Alert.alert("Error", "Failed to send OTP email");
        }
      }
    };

    handleNeedsAuth();
  }, [needsAuth, sendEmailWithOtp]);

  const handleRefresh = async () => {
    await fetchBalance();
  };

  const handleCopyTxHash = async () => {
    const hash = transactionResult
      ? typeof transactionResult === "string"
        ? transactionResult
        : transactionResult.hash
      : null;
    if (hash) {
      await Clipboard.setStringAsync(hash);
      Alert.alert("Success", "Transaction hash copied to clipboard!");
    }
  };

  const handleSendTransaction = () => {
    if (!recipientAddress || !sendAmount) {
      Alert.alert("Error", "Please enter recipient address and amount");
      return;
    }
    sendTransaction(
      { recipient: recipientAddress, amount: sendAmount, token: "usdc" },
      {
        onSuccess: () => {
          setShowSuccessModal(true);
          setRecipientAddress("");
          setSendAmount("");
        },
        onError: (error) => {
          console.error("Send error:", error);
          Alert.alert(
            "Error",
            error instanceof Error
              ? error.message
              : "Failed to send transaction"
          );
        },
      }
    );
  };

  const handleVerifyOTP = () => {
    if (!otpCode) {
      Alert.alert("Error", "Please enter the verification code");
      return;
    }
    verify(otpCode, {
      onSuccess: () => {
        setIsVerifyingOTP(false);
        setOtpCode("");
      },
      onError: (error) => {
        console.error("OTP verification error:", error);
        Alert.alert(
          "Error",
          error instanceof Error ? error.message : "Failed to verify OTP"
        );
      },
    });
  };

  const handleCancelOTP = () => {
    setIsVerifyingOTP(false);
    setOtpCode("");
  };

  if (authStatus === "logged-out" || authStatus === "initializing") {
    return <Redirect href="/signup" />;
  }

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl
            refreshing={isBalanceLoading}
            onRefresh={handleRefresh}
          />
        }
      >
        <Header title="Wallet Demo" />

        <WalletCard
          walletAddress={wallet?.address || ""}
          usdcBalance={usdcBalance ?? "0.00"}
          onCopyAddress={async () => {
            if (wallet?.address) {
              await Clipboard.setStringAsync(wallet.address);
              Alert.alert("Success", "Address copied to clipboard!");
            }
          }}
          onRefresh={handleRefresh}
        />

        <SendCard
          recipientAddress={recipientAddress}
          sendAmount={sendAmount}
          isSending={isSendingTransaction}
          onRecipientAddressChange={setRecipientAddress}
          onSendAmountChange={setSendAmount}
          onSend={handleSendTransaction}
        />

        <TouchableOpacity style={styles.signOutButton} onPress={logout}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>

      <SuccessModal
        visible={showSuccessModal}
        transactionHash={
          transactionResult
            ? typeof transactionResult === "string"
              ? transactionResult
              : transactionResult.hash
            : null
        }
        explorerLink={
          transactionResult && typeof transactionResult !== "string"
            ? transactionResult.explorerLink
            : null
        }
        onCopyTxHash={handleCopyTxHash}
        onClose={() => setShowSuccessModal(false)}
      />

      <OTPModal
        visible={isVerifyingOTP}
        otpCode={otpCode}
        isVerifying={isVerifyingCode}
        onOtpCodeChange={setOtpCode}
        onVerifyOTP={handleVerifyOTP}
        onCancel={handleCancelOTP}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  signOutButton: {
    alignItems: "center",
    marginTop: 20,
  },
  signOutText: {
    fontSize: 14,
    color: "#666",
    textDecorationLine: "underline",
  },
});
