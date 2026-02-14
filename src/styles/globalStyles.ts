import { StyleSheet, Platform, StatusBar } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  rowOne: {
    height: "30%",
  },
  rowTwo: {
    padding: 25,
    width: "100%",
    height: "70%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 15,
  },
  rowThree: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 90,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  input: {
    backgroundColor: "#F0F0F0",
    width: "100%",
    height: 50,
    fontSize: 12,
    borderRadius: 100,
    paddingLeft: 24,
    fontFamily: "Comfortaa",
  },
  button: {
    padding: 16,
    backgroundColor: "red",
    borderRadius: 10,
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    // alignSelf: "flex-end",
  },
  buttonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
    fontFamily: "Comfortaa",
  },
  heading: {
    fontFamily: "Comfortaa",
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 16,
    paddingBottom: 2,
    borderBottomColor: "red",
    borderBottomWidth: 1,
  },
});
