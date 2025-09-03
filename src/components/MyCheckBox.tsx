import * as React from "react";
import { StyleSheet, Text, SafeAreaView } from "react-native";
import { Checkbox } from "react-native-paper";

const MyCheckBox = ({checked, setChecked}) => {

  return (
        <SafeAreaView style={styles.container}>
           <Checkbox
              status={checked ? "checked" : "unchecked"}
              onPress={() => {
                 setChecked(!checked);
              }}
              color={"#5108C4"}
              uncheckColor={"red"}
           />
        </SafeAreaView>
     );
};

const styles = StyleSheet.create({
   container: {
      justifyContent: "center",
      alignItems: "center",
      height: '10px',
      width: '10px',
   },
});

export default MyCheckBox;
