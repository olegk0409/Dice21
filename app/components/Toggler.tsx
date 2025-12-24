import { loadDashboardItemsToVar, saveDashboardItems } from '@/utils/vars';
import React, { useEffect, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'

const Toggler = () => {
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    const getMusicVolume = async () => {
      const volume = await loadDashboardItemsToVar('volume');
      if (volume) {
        setIsOn(volume === 1)
      }
    }
    getMusicVolume();
  }, [])

  useEffect(() => {
    const saveMusicVolume = async () => {
      const volume = isOn ? 1 : 0;
      saveDashboardItems('volume', volume)
    }
    saveMusicVolume();
  }, [isOn]);

  const toggle = () => {
    setIsOn(!isOn);
  }

  return (
    <View style={{width: 70, height: 36, backgroundColor: '#F7B0314D', borderWidth: 2, borderColor: '#fff', borderRadius: 42, padding: 2}}>
      <TouchableOpacity 
        style={[
          {backgroundColor: '#FEC641', height: '100%', width: '50%', borderRadius: 100},
          !isOn && {transform: [{translateX: '100%'}], backgroundColor: 'gray'}
        ]}
        onPress={toggle}
      >
      </TouchableOpacity>
    </View>
  )
}

export default Toggler
