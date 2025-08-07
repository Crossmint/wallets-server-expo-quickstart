import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { formatAddress } from "@/lib/utils";
import type React from "react";

interface WalletCardProps {
  walletAddress: string;
  usdcBalance: string;
  onCopyAddress: () => void;
  onRefresh: () => void;
}

export default function WalletCard({
  walletAddress,
  usdcBalance,
  onCopyAddress,
  onRefresh,
}: WalletCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Your Wallet</Text>

      <TouchableOpacity onPress={onCopyAddress} style={styles.addressContainer}>
        <Text style={styles.addressLabel}>Address</Text>
        <Text style={styles.addressValue}>
          {walletAddress ? formatAddress(walletAddress) : "Loading..."}
        </Text>
        <Text style={styles.copyHint}>Tap to copy</Text>
      </TouchableOpacity>

      <View style={styles.balanceContainer}>
        <View style={styles.balanceRow}>
          <Image
            source={require("../assets/images/usdc.png")}
            style={styles.usdcIcon}
          />
          <Text style={styles.currencyLabel}>USDC</Text>
        </View>
        <Text style={styles.balanceValue}>${usdcBalance}</Text>
      </View>

      <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
        <Text style={styles.refreshButtonText}>Refresh Balance</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 20,
  },
  addressContainer: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  addressLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 5,
  },
  addressValue: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
    marginBottom: 5,
  },
  copyHint: {
    fontSize: 12,
    color: "#047857",
    fontStyle: "italic",
  },
  balanceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  usdcIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  currencyLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
  },
  balanceValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  refreshButton: {
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  refreshButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#047857",
  },
});
