/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import NfcManager, { NfcTech } from "react-native-nfc-manager";

NfcManager.start();

function App() {
  const [tagInfo, setTagInfo] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);

  async function readNdef() {
    try {
      setIsScanning(true);
      setTagInfo(null);

      await NfcManager.requestTechnology(NfcTech.FelicaIOS);

      const tag = await NfcManager.getTag();
      setTagInfo(tag);
    } catch (ex) {
      setTagInfo({ error: "Failed to read tag." });
    } finally {
      setIsScanning(false);
      await NfcManager.cancelTechnologyRequest();
    }
  }

  return (
    <View style={styles.wrapper}>
      {!isScanning && !tagInfo && (
        <TouchableOpacity style={styles.button} onPress={readNdef}>
          <Text style={styles.buttonText}>Scan a Tag</Text>
        </TouchableOpacity>
      )}

      {isScanning && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loaderText}>
            Waiting for NFC tag...{"\n"}Please tap your card to the sensor.
          </Text>
        </View>
      )}

      {tagInfo && !isScanning && (
        <View style={styles.result}>
          <Text style={styles.resultText}>
            {JSON.stringify(tagInfo, null, 2)}
          </Text>

          <TouchableOpacity style={styles.button} onPress={readNdef}>
            <Text style={styles.buttonText}>Scan Again</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  button: {
    marginTop: 20,
    padding: 16,
    backgroundColor: "#2196F3",
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  loader: {
    marginTop: 20,
    alignItems: "center",
  },
  loaderText: {
    marginTop: 10,
    textAlign: "center",
    color: "#333",
  },
  result: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    width: "100%",
  },
  resultText: {
    fontFamily: "monospace",
  },
});

export default App;
