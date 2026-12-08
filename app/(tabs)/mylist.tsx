import { AnimeCard } from '@/components/anime/AnimeCard';
import { ScreenHeader } from '@/components/anime/ScreenHeader';
import { useWatchlist } from '@/context/WatchlistContext';
import { myListAnime } from '@/data/anime';
import Feather from '@react-native-vector-icons/feather';
import { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function MyList() {
  const { savedIds, toggleSaved } = useWatchlist();
  const savedAnime = useMemo(
    () => myListAnime.filter((anime) => savedIds.includes(anime.id)),
    [savedIds],
  );

  return (
    <ScrollView className="flex-1 bg-yume-background" showsVerticalScrollIndicator={false}>
      <View className="flex-grow px-5 pb-8 pt-4">
        <ScreenHeader subtitle="Sua curadoria, do seu jeito." title="Minha lista" />

        <View className="mb-6 flex-row items-center rounded-2xl bg-[#FCE5E7] p-4">
          <View className="flex-1 pr-3">
            <Text className="font-inter text-[13px] font-bold text-yume-ink">
              A próxima maratona tá aqui.
            </Text>
            <Text className="mt-1 font-inter text-[10px] text-[#777680]">
              Sua lista de boas histórias.
            </Text>
          </View>
          <View className="h-9 w-9 items-center justify-center rounded-full bg-white">
            <Feather color="#E52851" name="bookmark" size={16} />
          </View>
        </View>

        <View className="mb-3 flex-row items-center justify-between">
          <Text className="font-inter text-[18px] font-bold text-yume-ink">Para ver sem pressa</Text>
          <Text className="font-inter text-[10px] text-yume-muted">{savedAnime.length} títulos</Text>
        </View>

        {savedAnime.length ? (
          savedAnime.map((anime) => (
            <AnimeCard
              anime={anime}
              key={anime.id}
              onToggleSaved={() => toggleSaved(anime.id)}
              saved
              variant="list"
            />
          ))
        ) : (
          <View className="items-center px-7 pt-14">
            <View className="h-[58px] w-[58px] items-center justify-center rounded-full bg-[#FFF0F2]">
              <Feather color="#E52851" name="bookmark" size={24} />
            </View>
            <Text className="mt-[18px] font-inter text-base font-bold text-[#28252D]">Sua lista está vazia</Text>
            <Text className="mt-2 text-center font-inter text-xs leading-[18px] text-yume-muted">
              Explore os títulos e salve os que quiser ver depois.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}