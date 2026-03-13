import React from 'react'
import { FlatList, Text, View ,FlatListProps} from 'react-native'
import library from '../../assets/data/library.json'
import { TrackListItem } from './TrackListItem'
import { utilsStyles } from '../styles'
import { Track } from 'react-native-track-player'


export type TrackListProps = Partial<FlatListProps<TrackListProps>> & {
  tracks?: TrackListProps[]
  Track: Track
}

const ItemDivider = () => { 
  return (
    <View style={{...utilsStyles.itemSeparator,marginVertical:9,marginLeft:60}} />
  )
} 
export  const TrackList = ({tracks,...FlatListprops}:TrackListProps) => { 
    return (
      <FlatList  ItemSeparatorComponent={ItemDivider} data={tracks} renderItem={({item:track})=> <TrackListItem track={track}/>} />
    ) 
}   