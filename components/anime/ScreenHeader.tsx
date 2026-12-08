import Feather from '@react-native-vector-icons/feather';
import { Text, TouchableOpacity, View } from 'react-native';

type ScreenHeaderProps = {
  title: string;
  subtitle: string;
  actionIcon?: 'bell' | 'search' | 'sliders';
  onAction?: () => void;
  onActionOut?: () => void;
};

export function ScreenHeader({ title, subtitle, actionIcon, onAction, onActionOut }: ScreenHeaderProps) {
  return (
    <View className="mb-[22px] flex-row items-center justify-between">
      <View>
        <Text className="font-inter text-[28px] font-bold tracking-[-1px] text-[#201E25]">
          {title}<Text className="text-yume-pink">.</Text>
        </Text>
        <Text className="mt-1 font-inter text-[13px] text-[#81808A]">{subtitle}</Text>
      </View>
      {actionIcon && (
        <View className='flex-row gap-x-4'>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={actionIcon === 'bell' ? 'Notificações' : 'Opções'}
          onPress={onAction}
          className="h-[46px] w-[46px] items-center justify-center rounded-full bg-white shadow-sm"
        >
          <Feather color="#28262D" name={actionIcon} size={21} />
          {actionIcon === 'bell' && (
            <View className="absolute right-3 top-[11px] h-[7px] w-[7px] rounded-full bg-yume-pink" />
          )}
        </TouchableOpacity>

  <TouchableOpacity
          accessibilityRole="button"
           onPress={onActionOut}
          className="h-[46px] w-[46px] items-center justify-center rounded-full bg-white shadow-sm"
        >
          <Feather color="#28262D" name='log-out' size={21} />
        </TouchableOpacity>

        </View>
      )}

      
    </View>
  );
}
