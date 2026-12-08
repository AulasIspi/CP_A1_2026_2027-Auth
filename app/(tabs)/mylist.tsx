import Feather from '@react-native-vector-icons/feather';
import { useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { AnimeCard } from '@/components/anime/AnimeCard';
import { GenreChips } from '@/components/anime/GenreChips';
import { ScreenHeader } from '@/components/anime/ScreenHeader';
import { animeCatalog } from '@/data/anime';
import { useWatchlist } from '@/context/WatchlistContext';

const listFilters = ['Todos', 'Assistindo', 'Quero assistir'];

export default function MyList() {
  const [selected, setSelected] = useState('Todos');
  const { savedIds, toggleSaved } = useWatchlist();
  const savedAnime = useMemo(
    () => animeCatalog.filter((anime) => savedIds.includes(anime.id)),
    [savedIds],
  );
  const filteredAnime = savedAnime.filter((anime) => selected === 'Todos' || anime.status === selected);

  return (
    <ScrollView className="flex-1 bg-yume-background" showsVerticalScrollIndicator={false}>
      <View className="flex-grow px-5 pb-8 pt-4">
        <ScreenHeader subtitle="Tudo o que você quer assistir." title="Minha lista" />
        <GenreChips genres={listFilters} onSelect={setSelected} selected={selected} />
        <View className="mb-[18px] mt-[26px] flex-row items-center justify-between">
          <Text className="font-inter text-xs text-yume-muted">{filteredAnime.length} títulos</Text>
          <Feather color="#8D8B95" name="filter" size={16} />
        </View>

        {filteredAnime.length ? (
          filteredAnime.map((anime) => (
            <AnimeCard
              anime={anime}
              key={anime.id}
              onToggleSaved={() => toggleSaved(anime.id)}
              saved
              variant="list"
            />
          ))
        ) : (
          <View className="items-center px-7 pt-[72px]">
            <View className="h-[58px] w-[58px] items-center justify-center rounded-full bg-[#FFF0F2]">
              <Feather color="#E52851" name="bookmark" size={24} />
            </View>
            <Text className="mt-[18px] font-inter text-base font-bold text-[#28252D]">Sua lista está vazia</Text>
            <Text className="mt-2 text-center font-inter text-xs leading-[18px] text-yume-muted">
              Explore os animes e salve os que quiser assistir.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}