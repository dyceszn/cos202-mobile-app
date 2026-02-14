import React from "react";
import { SafeAreaView, TouchableOpacity } from "react-native";
import LogoIcon from "../../assets/icons/logoipsum-365.svg";
import ProfileIcon from "../../assets/icons/profile.svg";
import CartIcon from "../../assets/icons/cart.svg";
import { styles } from "../styles/globalStyles";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";

export function BottomNav({ navigation }: BottomTabBarProps) {
  return (
    <SafeAreaView style={styles.rowThree}>
      <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
        <ProfileIcon width={20} height={40} />
      </TouchableOpacity>
      <LogoIcon width={40} height={40} />
      <TouchableOpacity onPress={() => navigation.navigate("Order")}>
        <CartIcon width={27} height={30} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
