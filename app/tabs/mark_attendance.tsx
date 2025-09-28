import React, { useState, useRef, useEffect } from 'react';
import { Dimensions, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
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

export default function FaceLedger() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [dialogOpen, setDialogOpen] = useState(false);

  const cameraRef = useRef<CameraView>(null);

  useEffect(() => {
    if (permission && !permission.granted) setDialogOpen(true);
  }, [permission]);

  function toggleCameraFacing() {
    setFacing(cur => (cur === 'back' ? 'front' : 'back'));
  }

  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePictureAsync();
      console.log('Photo URI:', photo?.uri);
      // you can navigate or save the photo here
    } catch (e) {
      console.log('Photo capture error:', e);
    }
  };

  const { width } = Dimensions.get('window');
  const cameraHeight = (width * 16) / 9;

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
    <SafeAreaView className="flex-1 bg-black">
      <View style={{ height: cameraHeight, width, position: 'relative' }}>
        <CameraView
          ref={cameraRef}
          facing={facing}
          style={{ flex: 1, borderRadius: 20 }}
        />

        {/* Capture Button */}
        <TouchableOpacity
          onPress={takePhoto}
          style={{
            position: 'absolute',
            bottom: 15,
            alignSelf: 'center',
            width: 80,
            height: 80,
            borderRadius: 40,
            borderWidth: 4,
            borderColor: 'white',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />

        {/* Flip Camera Button */}
        <TouchableOpacity
          onPress={toggleCameraFacing}
          style={{ position: 'absolute', right: 40, bottom: 30 }}
        >
          <MaterialIcons name="flip-camera-android" size={32} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
