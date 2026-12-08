import Feather from '@react-native-vector-icons/feather';
import { useRouter } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, Text, View } from 'react-native';
import { AnimeCard } from '@/components/anime/AnimeCard';
import { ScreenHeader } from '@/components/anime/ScreenHeader';
import { SectionTitle } from '@/components/anime/SectionTitle';
import { animeCatalog, featuredAnime } from '@/data/anime';
import { useWatchlist } from '@/context/WatchlistContext';

export default function Home() {
  const router = useRouter();
  const { savedIds, toggleSaved } = useWatchlist();

  return (
    <ScrollView className="flex-1 bg-yume-background" showsVerticalScrollIndicator={false}>
      <View className="flex-grow px-5 pb-8 pt-4">
        <ScreenHeader
          actionIcon="bell"
          onAction={() => Alert.alert('Notificações', 'Você está em dia com suas novidades.')}
          subtitle="Seu próximo universo."
          title="yume"
        />

        <View className="h-[282px] overflow-hidden rounded-[20px]">
          <Image className="absolute h-full w-full" source={{ uri: featuredAnime.image }} />
          <View className="flex-1 justify-between bg-[rgba(25,18,30,0.53)] p-[18px]">
            <View className="self-start rounded-xl bg-yume-pink px-[11px] py-[7px]">
              <Text className="font-inter text-[9px] font-bold tracking-[0.5px] text-white">DESTAQUE DA SEMANA</Text>
            </View>
            <View className="items-start">
              <Text className="font-inter text-[9px] font-semibold tracking-[1px] text-[#F8DDE4]">UMA NOVA JORNADA COMEÇA</Text>
              <Text className="mt-[7px] font-inter text-[22px] font-bold leading-[28px] text-white" numberOfLines={2}>
                {featuredAnime.title}
              </Text>
              <Text className="mt-[6px] font-inter text-[11px] leading-4 text-[#F2EEF2]" numberOfLines={2}>
                {featuredAnime.synopsis}
              </Text>
              <Pressable
                onPress={() => toggleSaved(featuredAnime.id)}
                className="mt-[14px] flex-row items-center gap-[7px] rounded-full bg-white px-[14px] py-[9px]"
              >
                <Feather
                  color="#E52851"
                  name={savedIds.includes(featuredAnime.id) ? 'check' : 'plus'}
                  size={17}
                />
                <Text className="font-inter text-[11px] font-semibold text-[#29252D]">
                  {savedIds.includes(featuredAnime.id) ? 'Na minha lista' : 'Adicionar à lista'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        <SectionTitle onAction={() => router.push('/(tabs)/search')} title="Em alta" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {animeCatalog.slice(0, 5).map((anime) => (
            <AnimeCard
              anime={anime}
              key={anime.id}
              onToggleSaved={() => toggleSaved(anime.id)}
              saved={savedIds.includes(anime.id)}
            />
          ))}
        </ScrollView>

        <SectionTitle onAction={() => router.push('/(tabs)/mylist')} title="Escolhas para você" />
        <View className="mt-0.5 flex-row items-center rounded-2xl bg-white p-[15px]">
          <View className="h-[42px] w-[42px] items-center justify-center rounded-[13px] bg-[#FFF0F2]">
            <Feather color="#E52851" name="heart" size={19} />
          </View>
          <View className="flex-1 px-3">
            <Text className="font-inter text-xs font-semibold text-[#28252D]">Histórias que vão ficar com você</Text>
            <Text className="mt-[5px] font-inter text-[10px] text-yume-muted">Descubra sua próxima série favorita.</Text>
          </View>
          <Feather color="#A09EA8" name="chevron-right" size={19} />
        </View>
      </View>
    </ScrollView>
  );
}