import { Text, TouchableOpacity, View } from 'react-native';

type SectionTitleProps = {
  title: string;
  action?: string;
  onAction?: () => void;
};

export function SectionTitle({ title, action = 'Ver todos', onAction }: SectionTitleProps) {
  return (
    <View className="mb-[14px] mt-[27px] flex-row items-center justify-between">
      <Text className="font-inter text-[18px] font-bold text-yume-ink">{title}</Text>
      {onAction && (
        <TouchableOpacity onPress={onAction}>
          <Text className="font-inter text-xs font-semibold text-yume-pink">{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
