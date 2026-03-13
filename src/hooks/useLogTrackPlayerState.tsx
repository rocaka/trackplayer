import { Event,useTrackPlayerEvents } from "react-native-track-player";


const events = [ Event.PlaybackState, Event.PlaybackError, Event.PlaybackActiveTrackChanged] 


export const uselogTrackPlayerState = () => {
  useTrackPlayerEvents(events, async (event) => {
    if (event.type === Event.PlaybackError) {
      console.warn('an error occured',event)
    }
    if (event.type === Event.PlaybackState) {
      console.log('playback state',event.state)
    }
    if (event.type === Event.PlaybackActiveTrackChanged) {
      console.log('track changed',event.index)
    }
   
  });
}