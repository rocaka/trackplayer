import { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { color, fontSize } from './tokens';
export const StackScreensWithSearchBar:NativeStackNavigationOptions = { 
    headerLargeTitle:true,
    headerLargeStyle:{backgroundColor:color.background},
    headerLargeTitleStyle:{color:color.text},
    headerTitleStyle:{fontSize:55},
    headerTintColor:color.text,
    headerTransparent:true,
    headerBlurEffect:'prominent',
    headerShadowVisible:false,
}


