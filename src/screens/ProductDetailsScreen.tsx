// import React, { useState } from 'react';
// import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar, Dimensions } from 'react-native';
// import { ArrowBigDown, ChevronLeft, Share2, ShoppingCart } from 'lucide-react-native';
// import Svg, { Path, Text as SvgText } from 'react-native-svg';
// import FiftyOffIcon from '../assets/icons/fiftyOffIcon';
// import ArrowDown from '../assets/icons/arrowDown';
// import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
// import { SIMILAR_PRODUCTS } from '../data/dummy';
// import { ProductVariantBottomSheet } from '../components/ProductVariantBottomSheet';
// import { ForgetSection } from '../components/ForgetSection';
// import { SafeAreaView } from 'react-native-safe-area-context';

// export const ProductDetailsScreen: React.FC<{ navigation: any, route: any }> = ({ navigation, route }) => {
//   const [sheetVisible, setSheetVisible] = useState(false);
//   const [itemWidth, setItemWidth] = useState(0);
//   const [activeIndex, setActiveIndex] = useState(0);

//   // Default to SIMILAR_PRODUCTS[0] just to display it for now
//   const product = route?.params?.product || SIMILAR_PRODUCTS[0];

//   const carouselImages = [
//     require('../assets/images/image 20.png'),
//     require('../assets/images/image 20.png'),
//     require('../assets/images/image 20.png'),
//     require('../assets/images/image 20.png'),
//     require('../assets/images/image 20.png')
//   ];

//   const handleScroll = (event: any) => {
//     if (itemWidth > 0) {
//       const scrollPosition = event.nativeEvent.contentOffset.x;
//       const index = Math.round(scrollPosition / itemWidth);
//       if (index !== activeIndex && index >= 0 && index < carouselImages.length) {
//         setActiveIndex(index);
//       }
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
//           <ChevronLeft color={COLORS.text} size={24} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle} numberOfLines={1}>Dairy milk silk chocolate Premium high quality</Text>
//         <View style={styles.headerRight}>
//           <TouchableOpacity style={styles.iconButton}>
//             <Share2 color={COLORS.textSecondary} size={24} />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
//         {/* Product Images & Title block */}
//         <View style={styles.mainBlock}>
//           {/* Mock image container or swiper */}
//           <View style={styles.imageContainer}>
//             <View style={styles.discountBadgeContainer}>
//               <FiftyOffIcon />
//             </View>
//             <View style={{ width: '100%' }} onLayout={(e) => setItemWidth(e.nativeEvent.layout.width)}>
//               {itemWidth > 0 && (
//                 <ScrollView
//                   horizontal
//                   pagingEnabled
//                   showsHorizontalScrollIndicator={false}
//                   onScroll={handleScroll}
//                   scrollEventThrottle={16}
//                   style={{ width: itemWidth }}
//                 >
//                   {carouselImages.map((img, idx) => (
//                     <View key={idx} style={{ width: itemWidth, alignItems: 'center' }}>
//                       <Image source={img} style={styles.heroImage} resizeMode="contain" />
//                     </View>
//                   ))}
//                 </ScrollView>
//               )}
//             </View>
//             <View style={styles.dotsContainer}>
//               {carouselImages.map((_, idx) => (
//                 <View key={idx} style={[styles.dot, activeIndex === idx && styles.dotActive]} />
//               ))}
//             </View>
//           </View>

//           <Text style={styles.brandText}>Cadbury</Text>
//           <Text style={styles.productName}>Dairy milk Silk Chocolate Bar</Text>
//           <Text style={styles.brandText}>64 g</Text>

//           <View style={styles.priceRow}>
//             <Text style={styles.productPrice}>₹{product.price} <Text style={styles.productOriginalPrice}>₹444</Text></Text>
//             <TouchableOpacity style={styles.optionsButton} onPress={() => setSheetVisible(true)}>
//               <Text style={styles.optionsButtonText}>2 options</Text>
//               <ArrowDown />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Similar product */}
//         <View style={styles.sectionMargin}>
//           <ForgetSection title="Similar product" products={SIMILAR_PRODUCTS} />
//         </View>

//         {/* Description */}
//         <View style={styles.descBlock}>
//           <Text style={styles.descTitle}>Description</Text>
//           <Text style={styles.descText}>
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
//           </Text>
//         </View>

//         {/* Customers also bought */}
//         <View style={styles.sectionMargin}>
//           <ForgetSection title="Customers also bought" products={SIMILAR_PRODUCTS} />
//         </View>

//       </ScrollView>

//       <ProductVariantBottomSheet
//         visible={sheetVisible}
//         onClose={() => setSheetVisible(false)}
//         product={product}
//       />
//     </SafeAreaView >
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,

//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.md,
//     backgroundColor: COLORS.white,
//     // marginBottom: SPACING.md,
//     borderBottomLeftRadius: SPACING.lg,
//     borderBottomRightRadius: SPACING.lg,
//     elevation: 2
//   },
//   iconButton: {
//     padding: SPACING.xs,
//   },
//   headerTitle: {
//     flex: 1,
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.medium,
//     color: COLORS.text,
//     marginHorizontal: SPACING.md,
//   },
//   headerRight: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   scrollContent: {
//     paddingBottom: SPACING.xxl,
//     paddingHorizontal: SPACING.lg,
//     marginTop: SPACING.sm,
//   },
//   mainBlock: {
//     backgroundColor: COLORS.white,
//     padding: SPACING.lg,
//     borderRadius: BORDER_RADIUS.lg,
//     marginBottom: SPACING.sm,
//     elevation: 2
//   },
//   imageContainer: {
//     alignItems: 'center',
//     position: 'relative',
//     marginTop: SPACING.xl,
//     marginBottom: SPACING.xl,
//     paddingHorizontal: SPACING.lg,
//   },
//   heroImage: {
//     width: '100%',
//     height: 300,
//   },
//   discountBadgeContainer: {
//     position: 'absolute',
//     top: -25,
//     left: 0,
//     zIndex: 1,
//   },
//   dotsContainer: {
//     flexDirection: 'row',
//     marginTop: SPACING.sm,
//   },
//   dot: {
//     width: 6,
//     height: 6,
//     borderRadius: 3,
//     backgroundColor: COLORS.border,
//     marginHorizontal: 3,
//   },
//   dotActive: {
//     backgroundColor: COLORS.warning,
//   },
//   brandText: {
//     fontSize: FONT_SIZE.sm,
//     color: COLORS.lightGray,
//     fontWeight: FONT_WEIGHT.regular
//   },
//   productName: {
//     fontSize: FONT_SIZE.lg,
//     color: COLORS.text,
//     fontWeight: FONT_WEIGHT.medium,
//     marginTop: 2,
//     marginBottom: SPACING.md,
//   },
//   productWeight: {
//     fontSize: FONT_SIZE.md,
//     color: COLORS.textSecondary,
//     marginBottom: SPACING.xs,
//   },
//   priceRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   productPrice: {
//     fontSize: FONT_SIZE.xl,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//   },
//   productOriginalPrice: {
//     fontSize: FONT_SIZE.md,
//     color: COLORS.textLight,
//     textDecorationLine: 'line-through',
//     fontWeight: FONT_WEIGHT.regular,
//   },
//   optionsButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 5,
//     backgroundColor: COLORS.primary,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: 8,
//     borderRadius: BORDER_RADIUS.sm,
//     elevation: 2
//   },
//   optionsButtonText: {
//     color: COLORS.white,
//     fontWeight: FONT_WEIGHT.medium,
//   },
//   sectionMargin: {
//     backgroundColor: COLORS.white,
//     paddingVertical: SPACING.sm,
//     marginTop: SPACING.sm,
//     borderRadius: BORDER_RADIUS.lg,
//     elevation: 2
//   },
//   descBlock: {
//     backgroundColor: COLORS.white,
//     padding: SPACING.lg,
//     marginTop: SPACING.md,
//     borderRadius: BORDER_RADIUS.lg,
//     elevation: 2
//   },
//   descTitle: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//     marginBottom: SPACING.sm,
//   },
//   descText: {
//     fontSize: 13,
//     color: COLORS.lightGray,
//     fontWeight: FONT_WEIGHT.regular,
//     lineHeight: 20,
//   },
// });










import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { ChevronLeft, Share2 } from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
import { SIMILAR_PRODUCTS } from '../data/dummy';
import { ProductVariantBottomSheet } from '../components/ProductVariantBottomSheet';
import { ForgetSection } from '../components/ForgetSection';
import { addToCart } from '../store/cartSlice';
import { RootState } from '../store';
import { ProductType } from '../types';
import FiftyOffIcon from '../assets/icons/fiftyOffIcon';
import ArrowDown from '../assets/icons/arrowDown';

export const ProductDetailsScreen: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const dispatch = useDispatch();
  const [sheetVisible, setSheetVisible] = useState(false);
  const [itemWidth, setItemWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const product: ProductType = route?.params?.product || SIMILAR_PRODUCTS[0];

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartItem = cartItems.find(i => i.product.id === product.id);
  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const carouselImages = [product.image, product.image, product.image, product.image, product.image];

  const handleScroll = (event: any) => {
    if (itemWidth > 0) {
      const scrollPosition = event.nativeEvent.contentOffset.x;
      const index = Math.round(scrollPosition / itemWidth);
      if (index !== activeIndex && index >= 0 && index < carouselImages.length) {
        setActiveIndex(index);
      }
    }
  };

  const handleSimilarProductPress = (selectedProduct: ProductType) => {
    navigation.push('ProductDetails', { product: selectedProduct });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
          <ChevronLeft color={COLORS.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{product.name}</Text>
        <View style={styles.headerRight}>
          {cartCount > 0 && (
            <TouchableOpacity style={styles.cartBadge} onPress={() => navigation.navigate('Cart')}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.iconButton}>
            <Share2 color={COLORS.textSecondary} size={24} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.mainBlock}>
          <View style={styles.imageContainer}>
            <View style={styles.discountBadgeContainer}>
              <FiftyOffIcon />
            </View>
            <View style={{ width: '100%' }} onLayout={(e) => setItemWidth(e.nativeEvent.layout.width)}>
              {itemWidth > 0 && (
                <ScrollView
                  horizontal
                  pagingEnabled
                  showsHorizontalScrollIndicator={false}
                  onScroll={handleScroll}
                  scrollEventThrottle={16}
                  style={{ width: itemWidth }}
                >
                  {carouselImages.map((img, idx) => (
                    <View key={idx} style={{ width: itemWidth, alignItems: 'center' }}>
                      <Image
                        source={typeof img === 'string' ? { uri: img } : img}
                        style={styles.heroImage}
                        resizeMode="contain"
                      />
                    </View>
                  ))}
                </ScrollView>
              )}
            </View>
            <View style={styles.dotsContainer}>
              {carouselImages.map((_, idx) => (
                <View key={idx} style={[styles.dot, activeIndex === idx && styles.dotActive]} />
              ))}
            </View>
          </View>

          <Text style={styles.brandText}>{product.category || 'Brand'}</Text>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.brandText}>{product.weight}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.productPrice}>
              ₹{product.price}{' '}
              {product.originalPrice > product.price && (
                <Text style={styles.productOriginalPrice}>₹{product.originalPrice}</Text>
              )}
            </Text>
            <TouchableOpacity style={styles.optionsButton} onPress={() => setSheetVisible(true)}>
              <Text style={styles.optionsButtonText}>2 options</Text>
              <ArrowDown />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionMargin}>
          <ForgetSection
            title="Similar product"
            products={SIMILAR_PRODUCTS.filter(p => p.id !== product.id)}
            onProductPress={handleSimilarProductPress}
          />
        </View>

        <View style={styles.descBlock}>
          <Text style={styles.descTitle}>Description</Text>
          <Text style={styles.descText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </Text>
        </View>

        <View style={styles.sectionMargin}>
          <ForgetSection
            title="Customers also bought"
            products={SIMILAR_PRODUCTS}
            onProductPress={handleSimilarProductPress}
          />
        </View>
      </ScrollView>

      {cartCount > 0 && (
        <TouchableOpacity style={styles.viewCartBar} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.viewCartText}>{cartCount} item{cartCount > 1 ? 's' : ''} added</Text>
          <Text style={styles.viewCartAction}>View Cart →</Text>
        </TouchableOpacity>
      )}

      <ProductVariantBottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        product={product}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: SPACING.lg,
    borderBottomRightRadius: SPACING.lg,
    elevation: 2,
  },
  iconButton: {
    padding: SPACING.xs,
  },
  headerTitle: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.text,
    marginHorizontal: SPACING.md,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  cartBadge: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  cartBadgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: FONT_WEIGHT.bold,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
  },
  mainBlock: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.sm,
    elevation: 2,
  },
  imageContainer: {
    alignItems: 'center',
    position: 'relative',
    marginTop: SPACING.xl,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  heroImage: {
    width: '100%',
    height: 300,
  },
  discountBadgeContainer: {
    position: 'absolute',
    top: -25,
    left: 0,
    zIndex: 1,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginTop: SPACING.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: COLORS.warning,
  },
  brandText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.lightGray,
    fontWeight: FONT_WEIGHT.regular,
  },
  productName: {
    fontSize: FONT_SIZE.lg,
    color: COLORS.text,
    fontWeight: FONT_WEIGHT.medium,
    marginTop: 2,
    marginBottom: SPACING.md,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  productOriginalPrice: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
    fontWeight: FONT_WEIGHT.regular,
  },
  optionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.sm,
    elevation: 2,
  },
  optionsButtonText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.medium,
  },
  sectionMargin: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    marginTop: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    elevation: 2,
  },
  descBlock: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginTop: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    elevation: 2,
  },
  descTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  descText: {
    fontSize: 13,
    color: COLORS.lightGray,
    fontWeight: FONT_WEIGHT.regular,
    lineHeight: 20,
  },
  viewCartBar: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    elevation: 4,
  },
  viewCartText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
  },
  viewCartAction: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
  },
});
