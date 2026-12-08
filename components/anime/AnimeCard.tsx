import Feather from '@react-native-vector-icons/feather';
import { Image, Pressable, Text, View } from 'react-native';
import { Anime } from '@/data/anime';

type AnimeCardProps = {
  anime: Anime;
  saved: boolean;
  onToggleSaved: () => void;
  variant?: 'poster' | 'grid' | 'list';
};

export function AnimeCard({ anime, saved, onToggleSaved, variant = 'poster' }: AnimeCardProps) {
  const isList = variant === 'list';
  const cardClass =
    variant === 'list' ? 'mb-4 w-full flex-row items-center rounded-2xl bg-white p-2.5' :
    variant === 'grid' ? 'mb-5 w-[48%]' : 'mr-3.5 w-[146px]';
  const posterClass =
    variant === 'list' ? 'h-[132px] w-[98px] shrink-0' :
    variant === 'grid' ? 'h-[226px] w-full' : 'h-[202px] w-full';
  const ratingClass = isList
    ? 'absolute left-1 top-1 flex-row items-center gap-0.5 rounded-lg bg-[rgba(28,24,32,0.76)] px-1.5 py-1'
    : 'absolute left-[9px] top-[9px] flex-row items-center gap-1 rounded-xl bg-[rgba(28,24,32,0.76)] px-2 py-[5px]';
  const saveButtonClass = isList
    ? 'absolute right-1 top-1 h-7 w-7 items-center justify-center rounded-full bg-white'
    : 'absolute right-[9px] top-[9px] h-[34px] w-[34px] items-center justify-center rounded-full bg-white';

  return (
    <View className={cardClass}>
      <View className={`relative overflow-hidden rounded-[15px] ${posterClass}`}>
        <Image accessibilityLabel={`${anime.title} poster`} source={{ uri: anime.image }} className="h-full w-full bg-[#E8E4EB]" />
        <View className={ratingClass}>
          <Feather color="#F6B944" name="star" size={isList ? 9 : 11} />
          <Text className={`font-inter font-semibold text-white ${isList ? 'text-[9px]' : 'text-[10px]'}`}>
            {anime.rating}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? `Remover ${anime.title} da lista` : `Adicionar ${anime.title} à lista`}
          onPress={onToggleSaved}
          className={saveButtonClass}
        >
          <Feather color={saved ? '#E52851' : '#25232A'} name="bookmark" size={isList ? 13 : 17} />
        </Pressable>
      </View>
      <View className={isList ? 'min-w-0 flex-1 pl-3' : 'pt-[9px]'}>
        <Text className="font-inter text-[13px] font-semibold leading-[18px] text-yume-ink" numberOfLines={2}>
          {anime.title}
        </Text>
        <Text className="mt-[5px] font-inter text-[11px] text-yume-muted" numberOfLines={1}>
          {anime.year}  ·  {anime.genres[0]}
        </Text>
        {isList && <Text className="mt-3 font-inter text-[11px] font-semibold text-yume-pink">{anime.status}</Text>}
      </View>
    </View>
  );
}
