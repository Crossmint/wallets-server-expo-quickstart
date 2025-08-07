import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Image,
} from "react-native";
import { formatAddress } from "@/lib/utils";
import type React from "react";

interface SuccessModalProps {
  visible: boolean;
  transactionHash: string | null;
  explorerLink: string | null;
  onCopyTxHash: () => void;
  onClose: () => void;
}

export default function SuccessModal({
  visible,
  transactionHash,
  explorerLink,
  onCopyTxHash,
  onClose,
}: SuccessModalProps) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Transaction Sent!</Text>

          <Image
            source={require("../assets/images/usdc.png")}
            style={styles.modalIcon}
          />

          <Text style={styles.modalSubtitle}>Transaction Hash:</Text>

          <TouchableOpacity
            style={styles.txHashContainer}
            onPress={onCopyTxHash}
          >
            <Text style={styles.txHashText}>
              {transactionHash ? formatAddress(transactionHash) : ""}
            </Text>
            <Text style={styles.copyHint}>Tap to copy</Text>
          </TouchableOpacity>

          <Text style={styles.explorerHint}>
            {explorerLink
              ? `View transaction in ${explorerLink}`
              : "Copy and paste in the Explorer to view transaction"}
          </Text>

          <TouchableOpacity style={styles.modalButton} onPress={onClose}>
            <Text style={styles.modalButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    width: "90%",
    maxWidth: 350,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 20,
  },
  modalIcon: {
    width: 60,
    height: 60,
    marginBottom: 20,
  },
  modalSubtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 10,
  },
  txHashContainer: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    width: "100%",
    alignItems: "center",
  },
  txHashText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
    marginBottom: 5,
  },
  copyHint: {
    fontSize: 12,
    color: "#05b959",
    fontStyle: "italic",
  },
  explorerHint: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: "#05b959",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
