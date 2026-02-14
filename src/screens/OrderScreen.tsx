import React from "react";
import { Text, TextInput, View, Image, TouchableOpacity } from "react-native";
import { styles } from "../styles/globalStyles";
import RNPickerSelect from "react-native-picker-select";
import { BottomNav } from "../components/BottomNav";

export default function OrderScreen() {
  const [selectedValue, setSelectedValue] = React.useState<string | null>(null);

  return (
    <View style={styles.container}>
      <View style={styles.rowOne}>
        <Image
          source={require("../../assets/images/Vector11.png")}
          style={styles.image}
        />
      </View>
      <View style={[styles.rowTwo, { gap: 24 }]}>
        <Text style={styles.heading}>Place Order</Text>
        <RNPickerSelect
          onValueChange={(value) => setSelectedValue(value)}
          items={[
            { label: "Rice", value: "1" },
            { label: "  Beans", value: "2" },
          ]}
          placeholder={{ label: "Select an order...", value: null }}
          style={{
            inputIOS: styles.input,
            inputAndroid: styles.input,
          }}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter any Special Instructions"
        />
        <TextInput style={styles.input} placeholder="Select Payment method" />
        <TextInput
          style={styles.input}
          placeholder="Next Reservation Date (if any). Eg. YYYY-MM-DD"
        />
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
