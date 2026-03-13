import {Image, TouchableHighlight, View, StyleSheet, Text} from "react-native"
// 移除 FastImage 导入
import {unkonwnArtistImage, unkowntrackImage} from "../app/constants/image"
import {color, fontSize} from "../app/constants/tokens"
import {defaultStyles} from "../styles/index"

export type TrackListItemProps = { 
  id: string;
  title: string;
  artist?: string;
  album: string;
  duration: number;
  cover?: string;
}

export const TrackListItem = ({track}: {track: TrackListItemProps}) => { 
  const isActiveTrack = false;
  return (
    <TouchableHighlight> 
      <View style={styles.trackItemContainer}>
        <View> 
          {/* 将 FastImage 替换为 Image */}
          <Image 
            source={{
              uri: track.artwork ?? unkowntrackImage,
            }}
            style={{
              ...styles.trackArtworkImage,
              opacity: isActiveTrack ? 0.5 : 1
            }}
          /> 
        </View>

        <View style={{width: '100%'}}> 
          <Text 
            numberOfLines={1}
            style={{
              ...styles.tracktitileText,
              color: isActiveTrack ? color.primary : color.text
            }}
          > 
            {track.title} 
          </Text>
          {
            track.artist && (
              <Text 
                numberOfLines={1}
                style={{
                  ...styles.trackartistText,
                  color: isActiveTrack ? color.primary : color.textMuted
                }}
              > 
                {track.artist} 
              </Text>
            )
          }
        </View>
      </View>
    </TouchableHighlight>
  )
}

const styles = StyleSheet.create({
  trackArtworkImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 10
  },
  tracktitileText: {
    ...defaultStyles.text,
    fontSize: fontSize.sm,
    fontWeight: '600',
    maxWidth: '90%',
  },
  trackartistText: {
    ...defaultStyles.text,
    color: color.textMuted,
    fontSize: 14,
    fontWeight: '400',
    marginTop: 4
  },
  trackItemContainer: {
    flexDirection: 'row',
    columnGap: 10,
    alignItems: 'center',
    padding: 10,
    top: 100
  }
})