import React from "react";
import { Text, TextInput, View, Image, TouchableOpacity } from "react-native";
import { styles } from "../styles/globalStyles";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.rowOne}>
        <Image
          source={require("../../assets/images/Vector11.png")}
          style={styles.image}
        />
      </View>
      <View style={styles.rowTwo}>
        <Text style={styles.heading}>Create Account</Text>
        <TextInput style={styles.input} placeholder="Enter First name" />
        <TextInput style={styles.input} placeholder="Enter Middle Name" />
        <TextInput style={styles.input} placeholder="Enter Last Name" />
        <TextInput
          style={styles.input}
          placeholder="Enter Date of Birth Eg. YYYY-MM-DD"
        />
        <TextInput style={styles.input} placeholder="Enter Address" />
        <TextInput
          style={styles.input}
          placeholder="Matric No."
          keyboardType="numeric"
        />
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
