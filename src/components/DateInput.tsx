import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

type DateInputProps = {
  placeholder?: string;
  onChange?: (date: Date) => void;
};

const DateInput: React.FC<DateInputProps> = ({
  placeholder = "Enter Next Reservation Date (if any)",
  onChange,
}) => {
  const [date, setDate] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  const handleDateChange = (_event: any, selectedDate?: Date) => {
    setShowPicker(false);
    if (selectedDate) {
      setDate(selectedDate);
      onChange?.(selectedDate);
    }
  };

  const formattedDate = date ? date.toLocaleDateString("en-GB") : "";

  return (
    <View>
      <TouchableOpacity
        onPress={() => setShowPicker(true)}
        style={styles.input}
      >
        <Text style={[styles.text, !formattedDate && { color: "#999" }]}>
          {formattedDate || placeholder}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "default"}
          onChange={handleDateChange}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#F0F0F0",
    width: "100%",
    height: 50,
    borderRadius: 100,
    paddingLeft: 24,
    justifyContent: "center",
  },
  text: {
    fontSize: 12,
    fontFamily: "Comfortaa", // make sure the font is loaded in your root
    color: "#000",
  },
});

export default DateInput;
