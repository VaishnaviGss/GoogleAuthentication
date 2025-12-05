import * as AuthSession from "expo-auth-session";
import * as Google from "expo-auth-session/providers/google";

import React, { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity } from "react-native";

export default function Main() {
  const [userInfo, setUserInfo] = useState<any>(null);

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId:
      "735208641600-rn1dlm5nq80tr7crii56r0207qcj9uad.apps.googleusercontent.com",
    responseType: AuthSession.ResponseType.Token,
    scopes: ["profile", "email"], // <-- add minimal scopes
  });

  useEffect(() => {
    (async () => {
      if (response?.type === "success") {
        const token = response?.authentication?.accessToken;
        if (!token) return;

        try {
          const res = await fetch(
            "https://www.googleapis.com/oauth2/v2/userinfo",
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          const user = await res.json();
          setUserInfo(user);
        } catch (e) {
          console.log("userinfo error", e);
          Alert.alert("Google Sign-In", "Failed to fetch user profile.");
        }
      } else if (response?.type === "error") {
        console.log("Auth error:", response.error);
        Alert.alert("Google Sign-In", "Authentication failed.");
      }
    })();
  }, [response]);

  return (
    <>
      <TouchableOpacity
        onPress={() => promptAsync({ showInRecents: true })} // <-- disable proxy
        activeOpacity={0.7}
      >
        <Text>Log In</Text>
      </TouchableOpacity>

      {userInfo && <Text>{userInfo.email}</Text>}
    </>
  );
}
