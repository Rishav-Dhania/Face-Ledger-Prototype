import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Animated, Dimensions, TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Input } from '@/components/ui/input';
import { ProgressChart } from 'react-native-chart-kit';
import { useColorScheme } from 'react-native';
import { router } from 'expo-router';

const ScrollView = Animated.ScrollView;
const screenWidth = Dimensions.get('window').width;

const pie_data = {
  labels: ['Total', 'Present', 'Absent'],
  data: [0.9, 0.6, 0.4],
};

export default function DashboardTeacher() {
  const scheme = useColorScheme();
  const bgFrom = scheme === 'dark' ? '#000' : '#fff';
  const bgTo = scheme === 'dark' ? '#000' : '#fff';

  const pie_chartConfig = {
    backgroundGradientFrom: bgFrom,
    backgroundGradientTo: bgTo,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(145, 224, 105, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(150,150,150, ${opacity})`,
    barPercentage: 0.5,
    fillShadowGradient: '#555',
    fillShadowGradientOpacity: 0.9,
    propsForBackgroundLines: {
      strokeDasharray: '',
      stroke: 'rgba(255,255,255,0.1)',
    },
  };

  const items = [
    'Btech IT 3rd Year',
    'Btech CSE 1st Year',
    'BSc Physics 4th Year',
    'Btech AIML 3rd Year',
    'Add Class +',
  ];

  return (
    <SafeAreaView className="flex-1 px-2 dark:bg-black bg-white">
      <View className="mt-2">
        <Text className="text-3xl">Face Ledger</Text>
      </View>

      <Input className="mt-4" placeholder="Search" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
      >
        <View className="flex mt-4 justify-center items-center mr-10">
          <ProgressChart
            data={pie_data}
            width={screenWidth}
            height={220}
            strokeWidth={16}
            radius={32}
            chartConfig={pie_chartConfig}
            hideLegend={false}
            style={{ overflow: 'hidden' }}
          />
        </View>

        <Text className="text-xl">Classes</Text>

        <View className="flex flex-row flex-wrap mt-4 -mx-2">
          {items.map((item, index) => (
            <View key={index} className="w-1/2 p-2">
              <TouchableOpacity
                className="border-[#a7e687] border-r-2 rounded-lg justify-center items-center h-24 pb-0.5"
                onPress={() =>
                  router.push({ pathname: '/student_list', params: { title: item } })
                }
              >
                <Text className="text-center max-w-[70%] break-words">{item}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
