import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
const LocationScreen = () => {
  const [status, setStatus] = useState<boolean>();
  const checkLocationPermission = async () => {
    const { status } = await Location.getForegroundPermissionsAsync();
    console.log(status);
  };
  useEffect(() => {});
  return (
    <View>
      <Text>Location</Text>
    </View>
  );
};

export default LocationScreen;

const styles = StyleSheet.create({});
