import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from "react-native";
import type React from "react";

interface SendCardProps {
  recipientAddress: string;
  sendAmount: string;
  isSending: boolean;
  onRecipientAddressChange: (value: string) => void;
  onSendAmountChange: (value: string) => void;
  onSend: () => void;
}

export default function SendCard({
  recipientAddress,
  sendAmount,
  isSending,
  onRecipientAddressChange,
  onSendAmountChange,
  onSend,
}: SendCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Send USDC</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Recipient Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter wallet address"
          value={recipientAddress}
          onChangeText={onRecipientAddressChange}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Amount</Text>
        <TextInput
          style={styles.input}
          placeholder="0.00"
          value={sendAmount}
          onChangeText={onSendAmountChange}
          keyboardType="decimal-pad"
        />
      </View>

      <TouchableOpacity
        style={[styles.sendButton, isSending && styles.buttonDisabled]}
        onPress={onSend}
        disabled={isSending}
      >
        {isSending ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.sendButtonText}>Send</Text>
        )}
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
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#f9f9f9",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: "#1a1a1a",
  },
  sendButton: {
    backgroundColor: "#05b959",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  sendButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
