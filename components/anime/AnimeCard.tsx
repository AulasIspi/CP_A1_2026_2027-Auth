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
    isList ? 'mb-3.5 w-full flex-row items-center rounded-2xl bg-white p-2.5' :
    variant === 'grid' ? 'mb-5 w-[48%]' : 'mr-3.5 w-[146px]';
  const posterClass =
    isList ? 'h-[82px] w-[66px] shrink-0' :
    variant === 'grid' ? 'aspect-[4/5] w-full' : 'h-[202px] w-full';
  const ratingClass = variant === 'grid'
    ? 'absolute bottom-1 left-1 flex-row items-center gap-1 rounded-lg bg-white px-1.5 py-1'
    : 'absolute right-1.5 top-1.5 flex-row items-center gap-1 rounded-md bg-white px-1.5 py-1';

  return (
    <View className={cardClass}>
      <View className={`relative overflow-hidden rounded-[15px] ${posterClass}`}>
        <Image accessibilityLabel={`${anime.title} poster`} source={{ uri: anime.image }} className="h-full w-full bg-[#E8E4EB]" />
        <View className={ratingClass}>
          <Feather color="#F6B944" name="star" size={10} />
          <Text className="font-inter text-[9px] font-semibold text-yume-ink">{anime.rating}</Text>
        </View>
        {variant === 'grid' && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={saved ? `Remover ${anime.title} da lista` : `Adicionar ${anime.title} à lista`}
            onPress={onToggleSaved}
            className="absolute right-1.5 top-1.5 h-7 w-7 items-center justify-center rounded-full bg-white"
          >
            <Feather color={saved ? '#E52851' : '#25232A'} name="bookmark" size={14} />
          </Pressable>
        )}
      </View>
      <View className={isList ? 'min-w-0 flex-1 pl-3' : 'pt-[7px]'}>
        <Text
          className={`font-inter font-semibold text-yume-ink ${isList ? 'text-xs' : 'text-[12px]'}`}
          numberOfLines={2}
        >
          {anime.title}
        </Text>
        <Text className="mt-1 font-inter text-[10px] text-yume-muted" numberOfLines={1}>
          {isList ? `${anime.year}  ·  ` : ''}{anime.mediaType}  ·  {anime.genre}
        </Text>
        {isList && (
          <View className="mt-1.5 flex-row items-center gap-2">
            <View className="flex-row items-center gap-1">
              <Feather color="#F6B944" name="star" size={9} />
              <Text className="font-inter text-[10px] font-semibold text-yume-ink">{anime.rating}</Text>
            </View>
            <Text className="font-inter text-[10px] text-yume-pink">{anime.status}</Text>
          </View>
        )}
      </View>
      {isList && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? `Remover ${anime.title} da lista` : `Adicionar ${anime.title} à lista`}
          onPress={onToggleSaved}
          className="ml-2 h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0F2]"
        >
          <Feather color={saved ? '#E52851' : '#8D8B95'} name={saved ? 'check' : 'plus'} size={14} />
        </Pressable>
      )}
    </View>
  );
}
