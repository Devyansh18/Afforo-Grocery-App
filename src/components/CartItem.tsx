// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
// import { useDispatch } from 'react-redux';
// import { addToCart, removeFromCart } from '../store/cartSlice';
// import { ProductType } from '../types';
// import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
// import { QuantitySelector } from './QuantitySelector';

// interface CartItemProps {
//   item: {
//     product: ProductType;
//     quantity: number;
//   };
// }

// export const CartItem: React.FC<CartItemProps> = ({ item }) => {
//   const dispatch = useDispatch();

//   return (
//     <View style={styles.container}>
//       <Image source={typeof item.product.image === 'string' ? { uri: item.product.image } : item.product.image} style={styles.image} resizeMode="cover" />
//       <View style={styles.infoContainer}>
//         <Text style={styles.name} numberOfLines={2}>{item.product.name}</Text>
//         <Text style={styles.weight}>{item.product.weight}</Text>
//       </View>
//       <View style={styles.priceContainer}>
//         <QuantitySelector
//           quantity={item.quantity}
//           onIncrement={() => dispatch(addToCart(item.product))}
//           onDecrement={() => dispatch(removeFromCart(item.product.id))}
//           small
//         />
//         <View style={styles.priceInfo}>
//           <Text style={styles.price}>₹{item.product.price}</Text>
//           {item.product.originalPrice > item.product.price && (
//             <Text style={styles.originalPrice}>₹{item.product.originalPrice}</Text>
//           )}
//         </View>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     padding: SPACING.md,
//     backgroundColor: COLORS.white,
//     borderRadius: BORDER_RADIUS.md,
//     marginBottom: SPACING.sm,
//     shadowColor: COLORS.black,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 2,
//     alignItems: 'center',
//   },
//   image: {
//     width: 64,
//     height: 64,
//     borderRadius: BORDER_RADIUS.sm,
//   },
//   infoContainer: {
//     flex: 1,
//     marginLeft: SPACING.md,
//     justifyContent: 'center',
//   },
//   name: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.semiBold,
//     color: COLORS.text,
//   },
//   weight: {
//     fontSize: FONT_SIZE.xs,
//     color: COLORS.textSecondary,
//     marginTop: 2,
//   },
//   priceContainer: {
//     alignItems: 'flex-end',
//     justifyContent: 'space-between',
//     marginLeft: SPACING.sm,
//   },
//   priceInfo: {
//     marginTop: SPACING.xs,
//     alignItems: 'flex-end',
//   },
//   price: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//   },
//   originalPrice: {
//     fontSize: FONT_SIZE.xs,
//     color: COLORS.textLight,
//     textDecorationLine: 'line-through',
//   },
// });




import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart, removeFromCart } from '../store/cartSlice';
import { ProductType } from '../types';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
import { QuantitySelector } from './QuantitySelector';

interface CartItemProps {
  item: {
    product: ProductType;
    quantity: number;
  };
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Image
        source={typeof item.product.image === 'string' ? { uri: item.product.image } : item.product.image}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>{item.product.name}</Text>
        <Text style={styles.weight}>{item.product.weight}</Text>
      </View>
      <View style={styles.priceContainer}>
        <QuantitySelector
          quantity={item.quantity}
          onIncrement={() => dispatch(addToCart(item.product))}
          onDecrement={() => dispatch(removeFromCart(item.product.id))}
          small
        />
        <View style={styles.priceInfo}>
          <Text style={styles.price}>₹{item.product.price * item.quantity}</Text>
          {item.product.originalPrice > item.product.price && (
            <Text style={styles.originalPrice}>₹{item.product.originalPrice}</Text>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.sm,
  },
  infoContainer: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'center',
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semiBold,
    color: COLORS.text,
  },
  weight: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  priceContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginLeft: SPACING.sm,
  },
  priceInfo: {
    marginTop: SPACING.xs,
    alignItems: 'flex-end',
  },
  price: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  originalPrice: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
  },
});
