import React, { useEffect } from "react";
import { StyleSheet, View, ActivityIndicator } from "react-native";
import {
  useCrossmintAuth,
  useWallet,
} from "@crossmint/client-sdk-react-native-ui";
import * as Linking from "expo-linking";
import { Redirect } from "expo-router";

export default function Index() {
  const {
    status: authStatus,
    createAuthSession,
    user,
    jwt,
  } = useCrossmintAuth();
  const { getOrCreateWallet, status: walletStatus } = useWallet();
  const url = Linking.useLinkingURL();

  useEffect(() => {
    if (url) {
      createAuthSession(url);
    }
  }, [url, createAuthSession]);

  useEffect(() => {
    const signupAndGetWallet = async () => {
      if (jwt && user?.email) {
        try {
          await getOrCreateWallet({
            chain: "solana",
            signer: {
              type: "email",
              email: user.email,
            },
          });
        } catch (error) {
          console.error("Error during auth state change handling:", error);
        }
      }
    };

    signupAndGetWallet();
  }, [jwt, user, getOrCreateWallet]);

  if (authStatus === "initializing" || authStatus === "in-progress") {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (authStatus === "logged-out") {
    return <Redirect href="/signup" />;
  }

  if (authStatus === "logged-in" && walletStatus === "loaded") {
    return <Redirect href="/wallet" />;
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
