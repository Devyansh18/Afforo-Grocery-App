// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
// import FiftyOffIcon from '../assets/icons/fiftyOffIcon';
// import ArrowDown from '../assets/icons/arrowDown';
// import { useDispatch } from 'react-redux';
// import { useNavigation } from '@react-navigation/native';
// import { addToCart } from '../store/cartSlice';
// import { ProductType } from '../types';
// import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';

// interface ForgetSectionProps {
//   products: ProductType[];
//   title?: string;
// }

// export const ForgetSection: React.FC<ForgetSectionProps> = ({ products, title = "Did you forget?" }) => {
//   const dispatch = useDispatch();
//   const navigation = useNavigation<any>();

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>{title}</Text>
//       <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
//         {products.map((product) => (
//           <TouchableOpacity
//             key={product.id}
//             style={styles.card}
//             onPress={() => navigation.push('ProductDetails', { product })}
//             activeOpacity={0.9}
//           >
//             <View style={styles.imageContainer}>
//               <View style={styles.discountBadge}>
//                 <FiftyOffIcon width={26} height={31} />
//               </View>
//               <Image source={typeof product.image === 'string' ? { uri: product.image } : product.image} style={styles.image} resizeMode="contain" />
//             </View>

//             <View style={styles.infoContainer}>
//               <Text style={styles.brandText}>Tata Tea</Text>
//               <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
//               <Text style={styles.weight}>{product.weight || '1 kg'}</Text>

//               <View style={styles.priceRow}>
//                 <Text style={styles.price}>₹{product.price}</Text>
//                 <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
//               </View>
//               <TouchableOpacity
//                 style={styles.optionsButton}
//                 activeOpacity={0.8}
//               >
//                 <Text style={styles.optionsButtonText}>2 options</Text>
//                 <ArrowDown />
//               </TouchableOpacity>
//               {/* <TouchableOpacity
//                 style={styles.optionsButton}
//                 onPress={() => product.id === 'sim-3' ? dispatch(addToCart(product)) : navigation.push('ProductDetails', { product })}
//                 activeOpacity={0.8}
//               >
//                 {product.id !== 'sim-3' ? (
//                   <>
//                     <Text style={styles.optionsButtonText}>2 options</Text>
//                     <ArrowDown />
//                   </>
//                 ) : (
//                   <Text style={styles.optionsButtonText}>Add</Text>
//                 )}
//               </TouchableOpacity> */}
//             </View>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     paddingVertical: SPACING.lg,
//   },
//   title: {
//     fontSize: FONT_SIZE.lg,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//     marginLeft: SPACING.lg,
//     marginBottom: SPACING.md,
//   },
//   scrollContent: {
//     paddingLeft: SPACING.lg,
//     paddingRight: SPACING.sm,
//   },
//   card: {
//     width: 125,
//     backgroundColor: 'transparent',
//     marginRight: SPACING.md,
//   },
//   imageContainer: {
//     width: '100%',
//     height: 120,
//     // backgroundColor: '#F8F8F8', // Light gray background for image area if needed, otherwise transparent
//     borderRadius: BORDER_RADIUS.md,
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//     marginBottom: SPACING.sm,
//   },
//   discountBadge: {
//     position: 'absolute',
//     top: 8,
//     left: 8,
//     zIndex: 1,
//   },
//   image: {
//     width: 70,
//     height: 70,
//     marginTop: 30,
//   },
//   infoContainer: {
//     paddingHorizontal: 4,
//   },
//   brandText: {
//     fontSize: 12,
//     color: '#ACACAC', // COLORS.lightGray
//     marginBottom: 2,
//   },
//   name: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.medium,
//     color: COLORS.text,
//     height: 40, // Fit 2 lines
//     lineHeight: 20,
//     marginBottom: 4,
//   },
//   weight: {
//     fontSize: 12,
//     color: '#ACACAC',
//     marginBottom: 8,
//   },
//   priceRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: SPACING.sm,
//   },
//   price: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: 'bold',
//     color: COLORS.text,
//     marginRight: 6,
//   },
//   originalPrice: {
//     fontSize: 12,
//     color: '#ACACAC',
//     textDecorationLine: 'line-through',
//   },
//   addButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: COLORS.primary, // #55913D
//     borderRadius: BORDER_RADIUS.md,
//     paddingVertical: 8,
//     width: '100%',
//   },
//   addButtonText: {
//     color: COLORS.white,
//     fontSize: FONT_SIZE.sm,
//     fontWeight: FONT_WEIGHT.medium,
//     marginRight: 4,
//   },
//   optionsButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 5,
//     backgroundColor: COLORS.primary,
//     paddingHorizontal: 2,
//     paddingVertical: 8,
//     borderRadius: BORDER_RADIUS.sm,
//     elevation: 2
//   },
//   optionsButtonText: {
//     color: COLORS.white,
//     fontWeight: FONT_WEIGHT.medium,
//   },
// });










import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { addToCart } from '../store/cartSlice';
import { ProductType } from '../types';
import { RootState } from '../store';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
import FiftyOffIcon from '../assets/icons/fiftyOffIcon';
import ArrowDown from '../assets/icons/arrowDown';

interface ForgetSectionProps {
  products: ProductType[];
  title?: string;
  onProductPress?: (product: ProductType) => void;
}

export const ForgetSection: React.FC<ForgetSectionProps> = ({
  products,
  title = 'Did you forget?',
  onProductPress,
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const getCartQuantity = (productId: string) => {
    const item = cartItems.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  const handleProductPress = (product: ProductType) => {
    if (onProductPress) {
      onProductPress(product);
    } else {
      navigation.push('ProductDetails', { product });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {products.map((product) => {
          const qty = getCartQuantity(product.id);
          return (
            <TouchableOpacity
              key={product.id}
              style={styles.card}
              onPress={() => handleProductPress(product)}
              activeOpacity={0.9}
            >
              <View style={styles.imageContainer}>
                <View style={styles.discountBadge}>
                  <FiftyOffIcon width={26} height={31} />
                </View>
                <Image
                  source={typeof product.image === 'string' ? { uri: product.image } : product.image}
                  style={styles.image}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.infoContainer}>
                <Text style={styles.brandText}>Tata Tea</Text>
                <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
                <Text style={styles.weight}>{product.weight || '1 kg'}</Text>

                <View style={styles.priceRow}>
                  <Text style={styles.price}>₹{product.price}</Text>
                  <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
                </View>

                {qty > 0 ? (
                  <View style={styles.quantityRow}>
                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        dispatch({ type: 'cart/removeFromCart', payload: product.id });
                      }}
                    >
                      <Text style={styles.qtyButtonText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyCount}>{qty}</Text>
                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        dispatch(addToCart(product));
                      }}
                    >
                      <Text style={styles.qtyButtonText}>+</Text>
                    </TouchableOpacity>


                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.optionsButton}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleProductPress(product);
                    }}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.optionsButtonText}>2 options</Text>
                    <ArrowDown />
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    marginLeft: SPACING.lg,
    marginBottom: SPACING.md,
  },
  scrollContent: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.sm,
  },
  card: {
    width: 125,
    backgroundColor: 'transparent',
    marginRight: SPACING.md,
  },
  imageContainer: {
    width: '100%',
    height: 120,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: SPACING.sm,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    zIndex: 1,
  },
  image: {
    width: 70,
    height: 70,
    marginTop: 30,
  },
  infoContainer: {
    paddingHorizontal: 4,
  },
  brandText: {
    fontSize: 12,
    color: '#ACACAC',
    marginBottom: 2,
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.text,
    height: 40,
    lineHeight: 20,
    marginBottom: 4,
  },
  weight: {
    fontSize: 12,
    color: '#ACACAC',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  price: {
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginRight: 6,
  },
  originalPrice: {
    fontSize: 12,
    color: '#ACACAC',
    textDecorationLine: 'line-through',
  },
  optionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 2,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.sm,
    elevation: 2,
  },
  optionsButtonText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.medium,
    fontSize: FONT_SIZE.sm,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingVertical: 4,
    paddingHorizontal: SPACING.sm,
  },
  qtyButton: {
    paddingHorizontal: 4,
  },
  qtyButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
  },
  qtyCount: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    minWidth: 20,
    textAlign: 'center',
  },
});
