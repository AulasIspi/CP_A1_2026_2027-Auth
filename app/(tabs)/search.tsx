import Feather from '@react-native-vector-icons/feather';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { AnimeCard } from '@/components/anime/AnimeCard';
import { MediaFilterChips } from '@/components/anime/MediaFilterChips';
import { animeCatalog } from '@/data/anime';
import { useWatchlist } from '@/context/WatchlistContext';

const mediaFilters = ['Tudo', 'Animes', 'Filmes'];

export default function Search() {
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Tudo');
  const { savedIds, toggleSaved } = useWatchlist();
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return animeCatalog.filter((anime) => {
      const matchesQuery =
        !normalizedQuery ||
        anime.title.toLocaleLowerCase().includes(normalizedQuery) ||
        anime.genre.toLocaleLowerCase().includes(normalizedQuery);
      const matchesFilter =
        selectedFilter === 'Tudo' ||
        (selectedFilter === 'Animes' && anime.mediaType === 'Anime') ||
        (selectedFilter === 'Filmes' && anime.mediaType === 'Filme');
      return matchesQuery && matchesFilter;
    });
  }, [query, selectedFilter]);

  return (
    <ScrollView className="flex-1 bg-yume-background" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View className="flex-grow px-5 pb-8 pt-4">
        <View className="mb-5">
          <Text className="font-inter text-[22px] font-bold leading-[27px] text-yume-ink">
            Encontre sua próxima
          </Text>
          <Text className="font-inter text-[22px] font-bold leading-[27px] text-yume-pink">
            obsessão.
          </Text>
        </View>
        <View className="mb-[17px] flex-row items-center gap-2.5 rounded-[14px] border border-yume-line bg-white px-[14px]">
          <Feather color="#9896A0" name="search" size={19} />
          <TextInput
            accessibilityLabel="Buscar animes"
            onChangeText={setQuery}
            placeholder="Buscar anime ou gênero"
            placeholderTextColor="#A6A4AE"
            returnKeyType="search"
            className="h-[50px] flex-1 font-inter text-[13px] text-[#28252D]"
            value={query}
          />
          {query.length > 0 && (
            <Pressable accessibilityLabel="Limpar busca" onPress={() => setQuery('')}>
              <Feather color="#8D8B95" name="x-circle" size={18} />
            </Pressable>
          )}
        </View>
        <MediaFilterChips filters={mediaFilters} onSelect={setSelectedFilter} selected={selectedFilter} />
        <View className="mb-3 mt-6 flex-row items-end justify-between">
            <Text className="font-inter text-[18px] font-bold text-yume-ink">Vale o play</Text>
            <Text className="font-inter text-[8px] font-semibold tracking-[0.5px] text-yume-muted">
              SELEÇÃO DA SEMANA
            </Text>
        </View>
        {results.length ? (
          <View className="flex-row flex-wrap justify-between">
            {results.map((anime) => (
              <AnimeCard
                anime={anime}
                key={anime.id}
                onToggleSaved={() => toggleSaved(anime.id)}
                saved={savedIds.includes(anime.id)}
                variant="grid"
              />
            ))}
          </View>
        ) : (
          <View className="items-center px-7 pt-[72px]">
            <View className="h-[58px] w-[58px] items-center justify-center rounded-full bg-[#FFF0F2]">
              <Feather color="#E52851" name="search" size={24} />
            </View>
            <Text className="mt-[18px] font-inter text-base font-bold text-[#28252D]">Nenhum anime encontrado</Text>
            <Text className="mt-2 text-center font-inter text-xs leading-[18px] text-yume-muted">
              Tente outro título ou escolha um gênero diferente.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}