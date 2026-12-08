import { AnimeCard } from '@/components/anime/AnimeCard';
import { ScreenHeader } from '@/components/anime/ScreenHeader';
import { SectionTitle } from '@/components/anime/SectionTitle';
import { useWatchlist } from '@/context/WatchlistContext';
import { useAuth } from '@/context/userContext';
import { animeCatalog, continueWatching, featuredAnime } from '@/data/anime';
import Feather from '@react-native-vector-icons/feather';
import { useRouter } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, Text, View } from 'react-native';

export default function Home() {
  const router = useRouter();
  const { savedIds, toggleSaved } = useWatchlist();
  const {user, siginOut } = useAuth();

  return (
    <ScrollView className="flex-1 bg-yume-background" showsVerticalScrollIndicator={false}>
      <View className="flex-grow px-5 pb-8 pt-4">
        <ScreenHeader
          actionIcon="bell"
          onActionOut={siginOut}
          onAction={() => Alert.alert('Notificações', 'Você está em dia com suas novidades.')}
          subtitle="Seu próximo universo."
          title="yume"
        />

        <View className="h-[282px] overflow-hidden rounded-[20px]">
          <Image className="absolute h-full w-full" source={{ uri: featuredAnime.image }} />
          <View className="flex-1 justify-between bg-[rgba(25,18,30,0.38)] p-4">
            <View className="flex-row items-center justify-between">
              <View className="rounded-full bg-white px-2.5 py-1.5">
                <Text className="font-inter text-[8px] font-bold tracking-[0.5px] text-yume-pink">ESCOLHA YUME</Text>
              </View>
              <Text className="font-inter text-[9px] font-semibold text-white">01 / 03</Text>
            </View>
            <View className="items-start">
              <Text className="font-inter text-[21px] font-bold leading-[26px] text-white" numberOfLines={1}>
                {featuredAnime.title}
              </Text>
              <Text className="mt-1 font-inter text-[10px] text-white">
                {featuredAnime.year}  ·  {featuredAnime.mediaType}  ·  {featuredAnime.detail}
              </Text>
              <View className="mt-3 flex-row items-center gap-2">
                <Pressable
                  accessibilityRole="button"
                  onPress={() => Alert.alert('Em breve', 'A reprodução estará disponível em breve.')}
                  className="flex-row items-center gap-1.5 rounded-full bg-yume-pink px-3.5 py-2"
                >
                  <Feather color="#FFFFFF" name="play" size={12} />
                  <Text className="font-inter text-[10px] font-semibold text-white">Assistir agora</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Adicionar Além das nuvens à minha lista"
                  onPress={() => toggleSaved(featuredAnime.id)}
                  className="h-8 w-8 items-center justify-center rounded-full bg-white"
                >
                  <Feather
                    color={savedIds.includes(featuredAnime.id) ? '#E52851' : '#28252D'}
                    name={savedIds.includes(featuredAnime.id) ? 'check' : 'plus'}
                    size={16}
                  />
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        <SectionTitle onAction={() => router.push('/(tabs)/search')} title="Feitos para você" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {animeCatalog.slice(1).map((anime) => (
            <AnimeCard
              anime={anime}
              key={anime.id}
              onToggleSaved={() => toggleSaved(anime.id)}
              saved={savedIds.includes(anime.id)}
            />
          ))}
        </ScrollView>

        <SectionTitle title="Só mais um episódio" />
        <View className="flex-row items-center rounded-2xl bg-white p-2.5">
          <Image
            accessibilityLabel={`${continueWatching.anime.title} capa`}
            className="h-[50px] w-[48px] rounded-lg bg-[#E8E4EB]"
            source={{ uri: continueWatching.anime.image }}
          />
          <View className="ml-2.5 flex-1">
            <Text className="font-inter text-[11px] font-semibold text-yume-ink">
              {continueWatching.anime.title}
            </Text>
            <Text className="mt-1 font-inter text-[9px] text-yume-muted">{continueWatching.episode}</Text>
            <View className="mt-2 h-1 overflow-hidden rounded-full bg-[#ECEBF0]">
              <View
                className="h-full rounded-full bg-yume-pink"
                style={{ width: `${continueWatching.progress * 100}%` }}
              />
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continuar episódio"
            onPress={() => Alert.alert('Em breve', 'A reprodução estará disponível em breve.')}
            className="ml-2 h-8 w-8 items-center justify-center rounded-full bg-[#FFF0F2]"
          >
            <Feather color="#E52851" name="play" size={13} />
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}