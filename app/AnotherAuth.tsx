import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import React, { useEffect } from "react";
import { Button, StyleSheet, View } from "react-native";

const signIn = async () => {
  try {
    await GoogleSignin.hasPlayServices();
    const res = await GoogleSignin.signIn();
  } catch (error: any) {
    switch (error.code) {
      case statusCodes.SIGN_IN_CANCELLED:
        console.error("User Sign In is required");
        break;
      case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
        console.error("Google Play Services are needed");
        break;
    }
    console.log("Error", error);
  }
};
const signOut = async () => {
  GoogleSignin.revokeAccess();
  const response = await GoogleSignin.signOut();
  console.log(response);
};

const AnotherAuth = () => {
  const configGoogleSignIn = () => {
    GoogleSignin.configure({
      scopes: ["https://www.googleapis.com/auth/calendar.readonly"],
    });
  };
  useEffect(() => {
    configGoogleSignIn(); // will execute everytime the component mounts
  }, []);
  return (
    <View>
      <Button title="Log in" onPress={signIn} />
      <Button title="signout" onPress={signOut} />
    </View>
  );
};

export default AnotherAuth;

const styles = StyleSheet.create({});
