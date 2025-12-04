import {
  GoogleSignin,
  GoogleSigninButton,
} from "@react-native-google-signin/google-signin";
import { useRouter } from "expo-router";
import { Button, View } from "react-native";
export default function Index() {
  const router = useRouter();
  GoogleSignin.configure({
    webClientId:
      "735208641600-mm13i6sr68k3l86hus5rilubnl84ftha.apps.googleusercontent.com",
    scopes: ["profile", "email"],
    offlineAccess: true,
    forceCodeForRefreshToken: false,
  });
  const GoogleLogin = async () => {
    // await GoogleSignin.hasPlayServices();
    // initiates signIn process
  };

  const googleSignIn = async () => {
    try {
      console.log("Inside");
      const userInfo = await GoogleSignin.signIn();
      console.log("user info:", userInfo);
    } catch (error) {
      console.log("Error", error);
    }
  };
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <GoogleSigninButton onPress={googleSignIn} />
      <Button title="Click" onPress={() => router.push("/authSessionExpo")} />
      <Button title="Click" onPress={() => router.push("/AnotherAuth")} />
    </View>
  );
}
