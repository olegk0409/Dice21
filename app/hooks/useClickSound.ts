
import { loadDashboardItemsToVar } from '@/utils/vars';
import { useAudioPlayer } from 'expo-audio';
import { useEffect } from 'react';

const useClickSound = () => {
    const sound = useAudioPlayer(require('@/assets/sounds/click.mp3'));
    
    useEffect(() => {
      (async () => {
        const volume = await loadDashboardItemsToVar('volume');
        
        if (volume === 0) {
          sound.muted = true;
        }
      })()
  
      return () => {
        sound.release()
      }
    }, [])

    const playSound = () => {
      sound.play();
      sound.seekTo(0);
    }

  return playSound;
}

export default useClickSound;
