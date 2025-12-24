import AsyncStorage from "@react-native-async-storage/async-storage";


export const saveDashboardItems = async (key, itemsForSave) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(itemsForSave));
  } catch (error) {
    console.error(error);
  }
};

export const loadDashboardItems = async (key, setter) => {
  try {
    const data = await AsyncStorage.getItem(key);
    if (data !== null) {
      setter(JSON.parse(data));
    }
  } catch (error) {
    console.error(error);
  }
};

export const loadDashboardItemsToVar = async (key) => {
  let items = null;
  try {
    const data = await AsyncStorage.getItem(key);
    if (data !== null) {
      items = JSON.parse(data);
    }
  } catch (error) {
    console.error(error);
  }

  return items;
};

export const generateRandomId = (): string => {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
};

export const diceImages = {
  1: require('@/assets/images/dice/1.png'),
  2: require('@/assets/images/dice/2.png'),
  3: require('@/assets/images/dice/3.png'),
  4: require('@/assets/images/dice/4.png'),
  5: require('@/assets/images/dice/5.png'),
  6: require('@/assets/images/dice/6.png'),
  '?': require('@/assets/images/dice/unknown.png')
}

export const cardImages = {
  1: require('@/assets/images/cards/front/1.png'),
  2: require('@/assets/images/cards/front/2.png'),
  3: require('@/assets/images/cards/front/3.png'),
  4: require('@/assets/images/cards/front/4.png'),
  5: require('@/assets/images/cards/front/5.png'),
  6: require('@/assets/images/cards/front/6.png'),
  7: require('@/assets/images/cards/front/7.png'),
  8: require('@/assets/images/cards/front/8.png'),
  9: require('@/assets/images/cards/front/9.png'),
  10: require('@/assets/images/cards/front/10.png'),
  11: require('@/assets/images/cards/front/11.png'),
}