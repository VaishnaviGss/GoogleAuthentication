import {
  GoogleSignin,
  GoogleSigninButton,
} from "@react-native-google-signin/google-signin";
import { View } from "react-native";
export default function Index() {
  GoogleSignin.configure({
    webClientId:
      "735208641600-rn1dlm5nq80tr7crii56r0207qcj9uad.apps.googleusercontent.com",
    scopes: ["profile", "email"],
    offlineAccess: true,
    forceCodeForRefreshToken: false,
  });
  const GoogleLogin = async () => {
    // check if users' device has google play services
    await GoogleSignin.hasPlayServices();

    // initiates signIn process
    const userInfo = await GoogleSignin.signIn();
    return userInfo;
  };

  const googleSignIn = async () => {
    try {
      const response = await GoogleLogin();
      const { idToken, user } = response.data ?? {};
      console.log("token:", response?.data);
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
    </View>
  );
}
