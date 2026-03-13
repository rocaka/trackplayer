// index.tsx
import { View, TextInput } from "react-native"
import { defaultStyles } from "../../../styles"
import { TrackList } from "../../../components/TrackList"
import { useNavigationSearch } from "../../../hooks/useNavigationSearch"
import { color } from "../../constants/tokens"
import Icon from 'react-native-vector-icons/Ionicons' // 需要先安装 react-native-vector-icons

const SongsScreen = () => {
  const { search, setSearch, filteredTracks, placeholder } = useNavigationSearch({
    searchBarOptions: {
      placeholder: 'Find a song...',
    },
  })

  return (
    <View style={defaultStyles.container}>
      {/* 自定义搜索栏 */}
      <View style={{
        top: 70,
        flexDirection: 'row',
        alignItems: 'center',
        height: 40,
        borderColor: color.text,
        borderWidth: 1,
        borderRadius: 8,
        margin: 10,
        backgroundColor: '#0e0e0eff',
        overflow: 'hidden',
      }}>
        <Icon 
          name="search" 
          size={20} 
          color={color.text} 
          style={{ marginLeft: 10 }} 
        />
        <TextInput
          placeholder={placeholder}
          value={search}
          onChangeText={setSearch}
          style={{
            flex: 1,
            height: 40,
            paddingHorizontal: 15,
            color: color.text,
            backgroundColor: '#0e0e0eff',
          }}
          placeholderTextColor={color.text}
        />
      </View>
      
      <TrackList tracks={filteredTracks} />
    </View>
  )
}

export default SongsScreen