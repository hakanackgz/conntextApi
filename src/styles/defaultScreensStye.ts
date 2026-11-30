import { StyleSheet } from "react-native";
import { APPCOLORS } from "../theme/colors";

const defaultScreenStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:APPCOLORS.WHITE,
        paddingHorizontal:10
    },
})

export {defaultScreenStyle}