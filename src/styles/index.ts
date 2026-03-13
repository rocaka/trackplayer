import {StyleSheet} from 'react-native'
import {color,fontSize} from '../app/constants/tokens'
export const defaultStyles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:color.background,
    },
    text:{
        fontSize:fontSize.base,
        color:color.text,
    }

})

export const utilsStyles = StyleSheet.create({
    itemSeparator:{
        borderColor:color.textMuted,
        borderWidth:StyleSheet.hairlineWidth,
        opacity:0.3
    }
})