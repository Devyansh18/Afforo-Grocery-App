// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { CartScreen } from '../screens/CartScreen';
// import { ProductDetailsScreen } from '../screens/ProductDetailsScreen';


// const Stack = createNativeStackNavigator();

// export const AppNavigator = () => {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="ProductDetails">
//         <Stack.Screen name="Cart" component={CartScreen} />
//         <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };



import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartScreen } from '../screens/CartScreen';
import { ProductDetailsScreen } from '../screens/ProductDetailsScreen';
import { ProductType } from '../types';

export type RootStackParamList = {
  ProductDetails: { product?: ProductType };
  Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="ProductDetails">
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
