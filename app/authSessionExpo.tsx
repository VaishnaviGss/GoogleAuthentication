import * as AuthSession from "expo-auth-session";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity } from "react-native";

WebBrowser.maybeCompleteAuthSession();
const GOOGLE_ANDROID_CLIENT_ID =
  "735208641600-rn1dlm5nq80tr7crii56r0207qcj9uad.apps.googleusercontent.com";
const redirectUri = AuthSession.makeRedirectUri({
  scheme: "googleauthentication",
});
export default function Main() {
  const [userInfo, setUserInfo] = useState("");
  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: GOOGLE_ANDROID_CLIENT_ID,
    redirectUri,
    scopes: ["profile", "email"],
  });

  useEffect(() => {
    handleSignInWithGoogle();
  }, [response]);
  useEffect(() => {
    console.log(
      AuthSession.makeRedirectUri({
        scheme: "googleauthentication",
        path: "SuccessScreen",
      })
    );
  }, []);
  const handleSignInWithGoogle = async () => {
    if (response?.type === "success") {
      await getUserInfo(response?.authentication?.accessToken);
    }
  };

  const getUserInfo = async (token: any) => {
    try {
      const response = await fetch(
        "https://www.googleapis.com/userinfo/v2/me",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const user = await response.json();

      console.log(user);
      setUserInfo(user);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <>
      {/* Google */}
      <TouchableOpacity
        onPress={() => {
          promptAsync();
        }}
        activeOpacity={0.7}
      >
        <Text>Log In</Text>
      </TouchableOpacity>
    </>
  );
}
