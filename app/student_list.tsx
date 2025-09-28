import React from 'react';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View } from 'react-native';
import { useRouter } from "expo-router";

export default function StudentListScreen() {

  const router = useRouter();
  const { title } = useLocalSearchParams<{ title?: string }>();

  return (
    <SafeAreaView className="flex-1 px-2 dark:bg-black bg-white">

      <Text className="text-xl text-center">{title}</Text>

      <View className="flex-1">
        <Button className="absolute bottom-4 left-4 right-4" onPress={() => router.push("/face_ledger")}>
          <Text>Take Attendance</Text>
        </Button>
      </View>



    </SafeAreaView>
  );
}
