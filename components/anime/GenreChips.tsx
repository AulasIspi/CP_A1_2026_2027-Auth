import { Pressable, ScrollView, Text, View } from 'react-native';

type GenreChipsProps = {
  genres: string[];
  selected: string;
  onSelect: (genre: string) => void;
};

export function GenreChips({ genres, selected, onSelect }: GenreChipsProps) {
  return (
    <ScrollView className="h-9 flex-grow-0" horizontal showsHorizontalScrollIndicator={false}>
      <View className="h-9 flex-row items-center gap-2.5 pr-5">
        {genres.map((genre) => {
          const active = selected === genre;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              className={`h-8 shrink-0 flex-row items-center justify-center rounded-full border px-4 ${active ? 'border-yume-pink bg-yume-pink' : 'border-[#EAE9EE] bg-white'}`}
              key={genre}
              onPress={() => onSelect(genre)}
            >
              <Text className={`font-inter text-xs leading-4 ${active ? 'font-semibold text-white' : 'text-[#777680]'}`}>
                {genre}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
