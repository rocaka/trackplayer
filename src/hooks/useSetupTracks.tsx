import { useEffect, useRef } from "react"
import TrackPlayer, { RepeatMode} from "react-native-track-player"


 const setupPlayer = async () => {
  await TrackPlayer.setupPlayer({
    maxCacheSize: 1024 * 10,
  })
  await TrackPlayer.setVolume(10)
  await TrackPlayer.setRepeatMode(RepeatMode.Queue)
}

export const useSetupTracks = ({onLoad}: {onLoad: ()=>void }) => { 
    const isinitialized = useRef(false)
    useEffect(()=>{
            setupPlayer().then(()=>{
                isinitialized.current = true,
                onLoad?.(),
               console.log("SUCCESS setting up player")
            }).catch(error=>{
                isinitialized.current = false,
                console.log("Error setting up player"),
                console.error(error)
            })
        },[onLoad,''])
  
}