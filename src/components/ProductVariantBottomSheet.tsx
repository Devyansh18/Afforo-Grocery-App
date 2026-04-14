// import React, { useEffect, useRef } from 'react';
// import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated, TouchableWithoutFeedback, Image } from 'react-native';
// import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
// import { ProductType } from '../types';
// import { QuantitySelector } from './QuantitySelector';
// import { useNavigation } from '@react-navigation/native';
// // import { Navigation } from 'lucide-react-native';

// interface ProductVariantBottomSheetProps {
//   visible: boolean;
//   onClose: () => void;
//   product: ProductType;
// }

// export const ProductVariantBottomSheet: React.FC<ProductVariantBottomSheetProps> = ({ visible, onClose, product }) => {
//   const navigation = useNavigation();
//   const slideAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     if (visible) {
//       Animated.timing(slideAnim, {
//         toValue: 1,
//         duration: 300,
//         useNativeDriver: true,
//       }).start();
//     } else {
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 200,
//         useNativeDriver: true,
//       }).start();
//     }
//   }, [visible, slideAnim]);

//   if (!visible) return null;

//   return (
//     <Modal visible={visible} transparent animationType="none">
//       <TouchableWithoutFeedback onPress={onClose}>
//         <View style={styles.overlay}>
//           <TouchableWithoutFeedback>
//             <Animated.View
//               style={[
//                 styles.bottomSheet,
//                 {
//                   transform: [
//                     {
//                       translateY: slideAnim.interpolate({
//                         inputRange: [0, 1],
//                         outputRange: [400, 0], // slide from bottom
//                       }),
//                     },
//                   ],
//                 },
//               ]}
//             >
//               <Text style={styles.title} numberOfLines={2}>{product.name}</Text>

//               <View style={styles.optionsList}>
//                 {/* Variant 1 mock */}
//                 <View style={styles.optionItem}>
//                   <View style={styles.imageWrapper}>
//                     <Image source={typeof product.image === 'string' ? { uri: product.image } : product.image} style={styles.optImage} />
//                     <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
//                   </View>
//                   <View style={styles.optDetails}>
//                     <Text style={styles.optWeight}>3 x 1kg</Text>
//                     <Text style={styles.optPrice}>₹444 <Text style={{ textDecorationLine: 'line-through', color: COLORS.textLight }}>₹444</Text></Text>
//                   </View>
//                   <QuantitySelector quantity={1} onIncrement={() => { }} onDecrement={() => { }} small />
//                 </View>

//                 {/* Variant 2 mock */}
//                 <View style={[styles.optionItem, { marginBottom: SPACING.xl }]}>
//                   <View style={styles.imageWrapper}>
//                     <Image source={typeof product.image === 'string' ? { uri: product.image } : product.image} style={styles.optImage} />
//                     <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
//                   </View>
//                   <View style={styles.optDetails}>
//                     <Text style={styles.optWeight}>3 x 1kg</Text>
//                     <Text style={styles.optPrice}>₹444 <Text style={{ textDecorationLine: 'line-through', color: COLORS.textLight }}>₹444</Text></Text>
//                   </View>
//                   <TouchableOpacity style={styles.addButton}>
//                     <Text style={styles.addButtonText}>Add</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>

//               <TouchableOpacity style={styles.confirmButton} onPress={() => navigation.navigate('Cart')}>
//                 <Text style={styles.confirmText}>Confirm</Text>
//               </TouchableOpacity>
//             </Animated.View>
//           </TouchableWithoutFeedback>
//         </View>
//       </TouchableWithoutFeedback>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.4)',
//     justifyContent: 'flex-end',
//   },
//   bottomSheet: {
//     backgroundColor: COLORS.background,
//     borderTopLeftRadius: BORDER_RADIUS.xl,
//     borderTopRightRadius: BORDER_RADIUS.xl,
//     padding: SPACING.lg,
//     paddingBottom: SPACING.xl * 1.5,
//   },
//   title: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.medium,
//     color: COLORS.text,
//     marginBottom: SPACING.lg,
//   },
//   optionsList: {
//     marginBottom: SPACING.lg,
//   },
//   optionItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: COLORS.white,
//     padding: SPACING.md,
//     borderRadius: BORDER_RADIUS.md,
//     marginBottom: SPACING.sm,
//     shadowColor: COLORS.black,
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   imageWrapper: {
//     position: 'relative',
//   },
//   optImage: {
//     width: 48,
//     height: 48,
//     borderRadius: BORDER_RADIUS.sm,
//   },
//   badge: {
//     position: 'absolute',
//     top: -4,
//     right: -4,
//     backgroundColor: COLORS.warning,
//     width: 16,
//     height: 16,
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   badgeText: {
//     color: COLORS.white,
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   optDetails: {
//     flex: 1,
//     marginLeft: SPACING.md,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   optWeight: {
//     fontSize: FONT_SIZE.sm,
//     color: COLORS.textSecondary,
//     width: 60,
//   },
//   optPrice: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//   },
//   addButton: {
//     backgroundColor: COLORS.primary,
//     borderRadius: BORDER_RADIUS.sm,
//     paddingHorizontal: SPACING.xl,
//     paddingVertical: 6,
//   },
//   addButtonText: {
//     color: COLORS.white,
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.bold,
//   },
//   confirmButton: {
//     backgroundColor: COLORS.primary,
//     borderRadius: BORDER_RADIUS.md,
//     paddingVertical: SPACING.md,
//     alignItems: 'center',
//   },
//   confirmText: {
//     color: COLORS.white,
//     fontSize: FONT_SIZE.lg,
//     fontWeight: FONT_WEIGHT.bold,
//   },
// });














import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
  TouchableWithoutFeedback,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
import { ProductType } from '../types';
import { RootState } from '../store';
import { addToCart, removeFromCart } from '../store/cartSlice';
import { QuantitySelector } from './QuantitySelector';

interface ProductVariantBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  product: ProductType;
  variants?: ProductType[];
}

export const ProductVariantBottomSheet: React.FC<ProductVariantBottomSheetProps> = ({
  visible,
  onClose,
  product,
  variants,
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const slideAnim = useRef(new Animated.Value(0)).current;
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const displayVariants = variants && variants.length > 0 ? variants : [product];

  const getCartQuantity = (productId: string) => {
    const item = cartItems.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: visible ? 1 : 0,
      duration: visible ? 300 : 200,
      useNativeDriver: true,
    }).start();
  }, [visible, slideAnim]);

  if (!visible) return null;

  const totalInCart = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <Modal visible={visible} transparent animationType="none">
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <Animated.View
              style={[
                styles.bottomSheet,
                {
                  transform: [
                    {
                      translateY: slideAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [400, 0],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.title} numberOfLines={2}>{product.name}</Text>

              <View style={styles.optionsList}>
                {displayVariants.map((variant, index) => {
                  const qty = getCartQuantity(variant.id);
                  return (
                    <View key={variant.id} style={styles.optionItem}>
                      <View style={styles.imageWrapper}>
                        <Image
                          source={typeof variant.image === 'string' ? { uri: variant.image } : variant.image}
                          style={styles.optImage}
                        />
                        {qty > 0 && (
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>{qty}</Text>
                          </View>
                        )}
                      </View>
                      <View style={styles.optDetails}>
                        <Text style={styles.optWeight}>{variant.weight}</Text>
                        <Text style={styles.optPrice}>
                          ₹{variant.price}{' '}
                          {variant.originalPrice > variant.price && (
                            <Text style={{ textDecorationLine: 'line-through', color: COLORS.textLight }}>
                              ₹{variant.originalPrice}
                            </Text>
                          )}
                        </Text>
                      </View>
                      {qty > 0 ? (
                        <QuantitySelector
                          quantity={qty}
                          onIncrement={() => dispatch(addToCart(variant))}
                          onDecrement={() => dispatch(removeFromCart(variant.id))}
                          small
                        />
                      ) : (
                        <TouchableOpacity
                          style={styles.addButton}
                          onPress={() => dispatch(addToCart(variant))}
                        >
                          <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  );
                })}
              </View>

              <TouchableOpacity
                style={[styles.confirmButton, totalInCart === 0 && styles.confirmButtonDisabled]}
                onPress={() => {
                  onClose();
                  navigation.navigate('Cart');
                }}
                disabled={totalInCart === 0}
              >
                <Text style={styles.confirmText}>
                  {totalInCart > 0 ? `View Cart (${totalInCart})` : 'Confirm'}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    paddingBottom: SPACING.xl * 1.5,
  },
  title: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  optionsList: {
    marginBottom: SPACING.lg,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  imageWrapper: {
    position: 'relative',
  },
  optImage: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.sm,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: COLORS.warning,
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  optDetails: {
    flex: 1,
    marginLeft: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optWeight: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    width: 60,
  },
  optPrice: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.xl,
    paddingVertical: 6,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    opacity: 0.5,
  },
  confirmText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
  },
});
