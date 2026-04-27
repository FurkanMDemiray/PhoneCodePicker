import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import CountryPicker from "../components/CountryPicker";
import { Country } from "../components/countries";

const customPicker = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>Custom Country Picker</Text>

      <View style={styles.pickerView}>
        <CountryPicker
          selectedCountryCode={selectedCountry?.code || "US"}
          onSelect={(country) => setSelectedCountry(country)}
        />
      </View>

      {selectedCountry && (
        <View style={styles.result}>
          <Text style={styles.resultFlag}>{selectedCountry.flag}</Text>
          <Text style={styles.resultText}>
            {selectedCountry.name} ({selectedCountry.dialCode})
          </Text>
        </View>
      )}
    </View>
  );
};

export default customPicker;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  pickerView: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 32,
  },
  result: {
    marginTop: 24,
    alignItems: "center",
    gap: 8,
  },
  resultFlag: {
    fontSize: 48,
  },
  resultText: {
    fontSize: 18,
    color: "#007AFF",
  },
});
