import { loadDashboardItemsToVar } from '@/utils/vars';
import { useAudioPlayer } from 'expo-audio';
import { useEffect } from 'react';

const useMusic = () => {
  const music = useAudioPlayer(require('@/assets/sounds/music.mp3'));

  useEffect(() => {
    (async () => {
      const volume = await loadDashboardItemsToVar('volume');
      music.loop = true;
      music.play();
      
      if (volume === 0) {
        music.muted = true;
      }
    })()

    return () => {
      music.release()
    }
  }, [])
}

export default useMusic;