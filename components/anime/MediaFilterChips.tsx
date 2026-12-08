import Feather from '@react-native-vector-icons/feather';
import { Pressable, ScrollView, Text, View } from 'react-native';

type MediaFilterChipsProps = {
  filters: string[];
  selected: string;
  onSelect: (filter: string) => void;
};

export function MediaFilterChips({ filters, selected, onSelect }: MediaFilterChipsProps) {
  return (
    <View className="flex-row items-center justify-between">
      <ScrollView className="h-9 flex-1" horizontal showsHorizontalScrollIndicator={false}>
        <View className="h-9 flex-row items-center gap-2.5 pr-3">
          {filters.map((filter) => {
            const active = selected === filter;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                className={`h-8 shrink-0 flex-row items-center justify-center rounded-full border px-4 ${
                  active ? 'border-yume-pink bg-yume-pink' : 'border-[#EAE9EE] bg-white'
                }`}
                key={filter}
                onPress={() => onSelect(filter)}
              >
                <Text className={`font-inter text-xs leading-4 ${active ? 'font-semibold text-white' : 'text-[#777680]'}`}>
                  {filter}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      <View className="ml-2 h-9 w-9 items-center justify-center rounded-full border border-yume-line bg-white">
        <Feather color="#26232A" name="sliders" size={15} />
      </View>
    </View>
  );
}
