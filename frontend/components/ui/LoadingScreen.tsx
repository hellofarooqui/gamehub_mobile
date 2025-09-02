import { ActivityIndicator, View } from 'react-native';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const LoadingScreen = () => {
  return (
    <View className="w-full flex items-center justify-center font-dynapuff" style={{ paddingVertical: 64 }}>
      <View className="flex  gap-y-4 text-xl font-semibold">
        <ActivityIndicator size="large" color="white" />
      </View>
    </View>
  );
};

export default LoadingScreen;