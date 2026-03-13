import { Tabs } from "expo-router"
import { color, fontSize } from "../constants/tokens"
import { BlurView } from "expo-blur"
import { StyleSheet } from "react-native"
import {FontAwesome, FontAwesome6, Ionicons, MaterialCommunityIcons} from '@expo/vector-icons'
const TabsNavigation =()=>{

    return (
    <Tabs screenOptions={{
        tabBarActiveTintColor:color.primary,
        tabBarLabelStyle:{fontSize:fontSize.xs,fontWeight:'500'},
        headerShown:false,
        tabBarStyle:{
            position:'absolute',
            borderTopLeftRadius:20,
            borderTopRightRadius:20,
            borderTopWidth:0,
            paddingTop:-40,
            bottom:5,
        },
        tabBarBackground:()=>(
            <BlurView  intensity={100}  tint="dark"
             style={{
                ...StyleSheet.absoluteFillObject,
                overflow:'hidden',
                borderTopLeftRadius:20,
                borderTopRightRadius:20,
                backdropFilter:'blur(80px)',
             }}
            />
        )
        }}>
    <Tabs.Screen name='favorites'  options={{
        title:'Favorites',
        tabBarIcon:()=><FontAwesome name='heart' size={fontSize.base} color={color.primary}/>
    }}/>
    <Tabs.Screen name='playlists' options={{
        title:'Playlists',
        tabBarIcon:()=><MaterialCommunityIcons name='playlist-play' size={29} color={color.primary}/>
    }}/>
    <Tabs.Screen name='(songs)' options={{
        title:'Songs',
        tabBarIcon:()=><Ionicons name='musical-note-sharp' size={25} color={color.primary}/>
    }}/>
    <Tabs.Screen name='artists' options={{
        title:'Favorites',
        tabBarIcon:()=><FontAwesome6 name='users-line' size={20} color={color.primary}/>
    }}/>
   </Tabs>
    )
 

}

export default TabsNavigation