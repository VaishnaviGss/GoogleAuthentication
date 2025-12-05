import {
  GoogleSignin,
  GoogleSigninButton,
} from "@react-native-google-signin/google-signin";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, View } from "react-native";
export default function Index() {
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  GoogleSignin.configure({
    webClientId:
      "735208641600-mm13i6sr68k3l86hus5rilubnl84ftha.apps.googleusercontent.com",
    scopes: [
      "profile",
      "email",
      "https://www.googleapis.com/auth/calendar.readonly",
      "https://www.googleapis.com/auth/drive.metadata.readonly",
    ],
    offlineAccess: true,
    forceCodeForRefreshToken: false,
  });
  const GoogleLogin = async () => {
    // await GoogleSignin.hasPlayServices();
    // initiates signIn process
  };
  async function fetchCalendarAndDrive() {
    const result = await googleSignIn();
    if (result && result.tokens) {
      const { tokens } = result;
      console.log("Access Token:", tokens.accessToken);
      const [events] = await Promise.all([
        listCalendarEvents(tokens.accessToken),
        // listDriveFiles(tokens.accessToken),
      ]);
      console.log("events:", events);
      return { events };
    }
  }
  async function listCalendarEvents(accessToken: string) {
    const nowISO = new Date().toISOString();
    const url =
      "https://www.googleapis.com/calendar/v3/calendars/primary/events" +
      `timeMin=${encodeURIComponent(
        nowISO
      )}&singleEvents=true&orderBy=startTime`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) {
      throw new Error("calendar API failed: " + res.status);
    }
    return res.json();
  }

  async function listDriveFiles(accessToken: string) {
    const url =
      "https://www.googleapis.com/drive/v3/files" +
      "?pageSize=25&fields=files(id,name,mimeType,modifiedTime)";
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) throw new Error(`Drive API failed: ${res.status}`);
    return res.json(); // { files: [...] }
  }

  const googleSignIn = async () => {
    try {
      console.log("Inside");
      const userInfo = await GoogleSignin.signIn();
      const tokens = await GoogleSignin.getTokens();
      return { userInfo, tokens };
      // if (userInfo?.data) {
      //   setImageUrl(userInfo.data.user.photo);
      //   Object.entries(userInfo.data).forEach(([key, value]) => {
      //     console.log(`${key}:`, value);
      //   });
      // }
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
      <GoogleSigninButton onPress={fetchCalendarAndDrive} />
      {/* <Button title="Click" onPress={() => router.push("/authSessionExpo")} />
      <Button title="Click" onPress={() => router.push("/AnotherAuth")} /> */}
      {imageUrl && (
        <Image source={{ uri: imageUrl }} style={{ width: 100, height: 100 }} />
      )}
    </View>
  );
}
