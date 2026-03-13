// useNavigationSearch.tsx
import { useState, useMemo } from "react"
import tracks from "../../assets/data/library.json"
import { TrackListItemProps } from "../components/TrackListItem"

export const useNavigationSearch = (options?: { searchBarOptions?: { placeholder?: string } }) => {
  const [search, setSearch] = useState<string>('')

  // 根据搜索内容过滤 tracks
  const filteredTracks = useMemo(() => {
    if (!search) return tracks
    
    return tracks.filter((track: Track) => {
  return track.title.toLowerCase().includes(search.toLowerCase()) ||
    (track.artist && track.artist.toLowerCase().includes(search.toLowerCase()))
})
  }, [search])

  return {
    search,
    setSearch,
    filteredTracks,
    placeholder: options?.searchBarOptions?.placeholder || 'Search...'
  }
}