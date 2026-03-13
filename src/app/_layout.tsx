import {Stack} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import { useCallback } from 'react';
import { useSetupTracks } from '../hooks/useSetupTracks';
import { SplashScreen } from 'expo-router';
import { uselogTrackPlayerState } from '../hooks/useLogTrackPlayerState';

SplashScreen.preventAutoHideAsync();
const App = ()=>{
  const handleTrackPlayerLoaded = useCallback(()=>{
    SplashScreen.hideAsync();
  },[]) ;
  useSetupTracks({onLoad:handleTrackPlayerLoaded});
     uselogTrackPlayerState();
  return <SafeAreaProvider> 
            <RootNavigation />
            <StatusBar style="auto" />
         </SafeAreaProvider>
}


const RootNavigation =()=>{
  return(
  <Stack>
    <Stack.Screen name="(tabs)" options={{headerShown:false}} />
  </Stack>
  )
  
  

}

export default App