import React, { useState, useRef, useEffect } from 'react';
import { Dimensions, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { GestureHandlerRootView, Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export default function FaceLedger() {
  // --- Hooks must stay here at the top ---
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [dialogOpen, setDialogOpen] = useState(false);

  const cameraRef = useRef<CameraView>(null);
  const recording = useRef(false);

  const zoom = useSharedValue(0);     // 0–1 camera zoom
  const fill = useSharedValue(0);     // 0–1 white fill for shutter

  useEffect(() => {
    if (permission && !permission.granted) setDialogOpen(true);
  }, [permission]);

  function toggleCameraFacing() {
    setFacing(cur => (cur === 'back' ? 'front' : 'back'));
  }

  // --- Gestures ---
  const longPress = Gesture.LongPress()
    .onStart(async () => {
      fill.value = withTiming(1, { duration: 300 });
      recording.current = true;
      try {
        await cameraRef.current?.recordAsync({ maxDuration: 60 });
      } catch (e) {
        console.log('Recording error', e);
      }
    })
    .onEnd(() => {
      fill.value = withTiming(0, { duration: 200 });
      if (recording.current) {
        cameraRef.current?.stopRecording();
        recording.current = false;
      }
    });

  const pinch = Gesture.Pinch().onChange(e => {
    zoom.value = Math.min(Math.max(e.scale - 1, 0), 1);
  });

  const gesture = Gesture.Simultaneous(longPress, pinch);

  const animatedFillStyle = useAnimatedStyle(() => ({
    backgroundColor: `rgba(255,255,255,${fill.value})`,
    transform: [{ scale: withTiming(recording.current ? 1.2 : 1) }],
  }));

  const takePhoto = async () => {
    const photo = await cameraRef.current?.takePictureAsync();
    console.log('Photo URI:', photo?.uri);
  };

  const { width } = Dimensions.get('window');
  const cameraHeight = (width * 14) / 9;
  const skeletons = Array.from({ length: 10 });

  // --- Render based on permission, but AFTER hooks ---
  if (!permission) {
    return <View style={{ flex: 1, backgroundColor: 'black' }} />;
  }

  if (!permission.granted) {
    return (
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Camera Permission</DialogTitle>
            <DialogDescription>
              This app needs access to your camera to mark attendance. Please grant permission to continue.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onPress={async () => {
                await requestPermission();
                setDialogOpen(false);
              }}
            >
              <Text>Grant Permission</Text>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView className="flex-1 bg-black">
        <View style={{ height: cameraHeight, width, position: 'relative' }}>
          <CameraView
            ref={cameraRef}
            facing={facing}
            style={{ flex: 1, borderRadius: 20 }}
            zoom={zoom.value}
          />

          {/* SNAPCHAT-STYLE SHUTTER */}
          <GestureDetector gesture={gesture}>
            <Animated.View
              style={[
                {
                  position: 'absolute',
                  bottom: 10,
                  alignSelf: 'center',
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  borderWidth: 4,
                  borderColor: 'white',
                  justifyContent: 'center',
                  alignItems: 'center',
                },
                animatedFillStyle,
              ]}
            >
              <TouchableOpacity
                activeOpacity={1}
                onPress={takePhoto}
                style={{ width: 70, height: 70, borderRadius: 35  }}
              />
            </Animated.View>
          </GestureDetector>

          {/* Flip camera */}
          <TouchableOpacity
            onPress={toggleCameraFacing}
            style={{ position: 'absolute', right: 40, bottom: 30 }}
          >
            <MaterialIcons name="flip-camera-android" size={32} color="white" />
          </TouchableOpacity>
        </View>

        {/* Horizontal skeleton list */}
        <Animated.ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="absolute bottom-4 right-2 left-2"
        >
          {skeletons.map((_, index) => (
            <Skeleton key={index} className="h-36 w-28 rounded-2xl mr-4" />
          ))}
        </Animated.ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
