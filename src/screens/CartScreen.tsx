// import React from 'react';
// import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Image, StatusBar } from 'react-native';
// import { useSelector, useDispatch } from 'react-redux';
// import { ChevronLeft, Info, HelpCircle, MapPin, AlertCircle } from 'lucide-react-native';
// import { RootState } from '../store';
// import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
// import { CartItem } from '../components/CartItem';
// import { ForgetSection } from '../components/ForgetSection';
// import { AddressModal } from '../components/AddressModal';
// import { CouponSection } from '../components/CouponSection';
// import { DeliveryInstructions } from '../components/DeliveryInstructions';
// import { FORGET_PRODUCTS, SIMILAR_PRODUCTS, PRODUCTS } from '../data/dummy';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import AlertSign from '../assets/icons/AlertSign';


// export const CartScreen: React.FC = () => {
//   const { items } = useSelector((state: RootState) => state.cart);
//   const [addressVisible, setAddressVisible] = React.useState(false);

//   const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

//   // Dummy data for Out of stock
//   const outOfStockItem = PRODUCTS.find(p => p.outOfStock);

//   const deliveryFee = 0; // FREE
//   const platformFee = -444; // From figma image it shows Platform fee -444? Wait, no in Image 4 it says:
//   // Item total ₹444
//   // Delivery fee ₹444 FREE
//   // Discount -₹444
//   // Platform fee ₹444
//   // Oh, that's placeholders in the image, it says -₹444 for discount. 
//   const discount = subtotal > 0 ? -subtotal : 0; // Mock discount
//   const totalPayable = subtotal > 0 ? subtotal : 0;
//   const totalSavings = 99; // Mock savings

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity style={styles.backButton}>
//           <ChevronLeft color={COLORS.black} size={28} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Review Cart</Text>
//         <View style={{ width: 28 }} />
//       </View>

//       <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
//         {/* Savings Banner */}
//         <View style={styles.savingsBanner}>
//           <Text style={styles.savingsText}>You are saving ₹{totalSavings} with this order!</Text>
//         </View>

//         {/* Warning Banner */}
//         <View style={styles.warningBanner}>
//           {/* <AlertCircle size={16} color={COLORS.warning} style={{ marginRight: SPACING.sm }} /> */}
//           <AlertSign />
//           <View>
//             <Text style={styles.warningText}>Your order might be delayed due to high demand</Text>
//             <Text style={styles.warningText}>Your order might be delayed due to high demand</Text>
//           </View>
//         </View>

//         {/* Out of stock mock block */}
//         {outOfStockItem && (
//           <View style={styles.outOfStockContainer}>
//             <View style={styles.outOfStockHeader}>
//               <Text style={styles.outOfStockTitle}>This item is out of stock</Text>
//             </View>
//             <View style={styles.outOfStockContent}>
//               <Image source={typeof outOfStockItem.image === 'string' ? { uri: outOfStockItem.image } : outOfStockItem.image} style={styles.oosImage} resizeMode="cover" />
//               <View style={styles.oosInfo}>
//                 <Text style={styles.oosName} numberOfLines={2}>{outOfStockItem.name}</Text>
//                 <Text style={styles.oosWeight}>{outOfStockItem.weight}</Text>
//               </View>
//               <TouchableOpacity style={styles.deleteButton}>
//                 <Text style={styles.deleteButtonText}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}

//         {/* Similar items */}
//         {outOfStockItem && (
//           <ForgetSection title="Similar items" products={SIMILAR_PRODUCTS} />
//         )}

//         {/* Cart Items */}
//         <View style={styles.section}>
//           {items.map((item) => (
//             <CartItem key={item.product.id} item={item} />
//           ))}
//         </View>

//         {/* Forget Section */}
//         <ForgetSection title="Did you forget?" products={FORGET_PRODUCTS} />

//         {/* Coupons */}
//         <View style={styles.couponSection}>
//           <View style={styles.couponHeader}>
//             <View style={styles.couponTitleRow}>
//               <View style={styles.percentIcon} />
//               <Text style={styles.couponTitle}>Top coupons for you</Text>
//               <View style={styles.percentIcon} />
//             </View>
//           </View>
//           <CouponSection />
//           {/* Cashback info dummy */}
//           <View style={styles.cashbackBanner}>
//             <View style={styles.cashbackIcon} />
//             <View>
//               <Text style={styles.cashbackTitle}>Yay! You've received a cashback of ₹200</Text>
//               <Text style={styles.cashbackSubtitle}>The cashback will be added in your Aforro wallet</Text>
//             </View>
//           </View>
//         </View>

//         {/* Delivery Instructions */}
//         <DeliveryInstructions />

//         {/* Billing Details */}
//         <View style={styles.billingSection}>
//           <View style={styles.billingRow}>
//             <View style={styles.rowWithIcon}>
//               <View style={styles.numberIcon}><Text style={styles.numberIconText}>1</Text></View>
//               <Text style={styles.billingLabel}>Item total</Text>
//               <View style={styles.tagLabel}><Text style={styles.tagText}>Saved ₹20</Text></View>
//             </View>
//             <Text style={styles.billingValue}>₹{subtotal}</Text>
//           </View>
//           <View style={styles.billingRow}>
//             <View style={styles.rowWithIcon}>
//               <View style={styles.numberIcon}><Text style={styles.numberIconText}>2</Text></View>
//               <View>
//                 <Text style={styles.billingLabel}>Delivery fee</Text>
//                 <Text style={styles.deliveryFeeSub}>Add items worth ₹20 to get free delivery</Text>
//               </View>
//             </View>
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//               <Text style={[styles.billingValue, { textDecorationLine: 'line-through', color: COLORS.textLight, marginRight: 4 }]}>₹444</Text>
//               <Text style={[styles.billingValue, { color: COLORS.primary }]}>FREE</Text>
//             </View>
//           </View>
//           <View style={styles.billingRow}>
//             <View style={styles.rowWithIcon}>
//               <View style={styles.numberIcon}><Text style={styles.numberIconText}>3</Text></View>
//               <Text style={styles.billingLabel}>Discount</Text>
//             </View>
//             <Text style={styles.billingValue}>-₹444</Text>
//           </View>
//           <View style={styles.billingRow}>
//             <View style={styles.rowWithIcon}>
//               <View style={styles.numberIcon}><Text style={styles.numberIconText}>4</Text></View>
//               <Text style={styles.billingLabel}>Platform fee</Text>
//             </View>
//             <Text style={styles.billingValue}>-₹444</Text>
//           </View>
//           <View style={[styles.billingRow, styles.totalRow]}>
//             <Text style={styles.totalLabel}>Total payable amount</Text>
//             <Text style={styles.totalValue}>₹{totalPayable}</Text>
//           </View>
//         </View>

//         {/* Savings Bottom Banner */}
//         <View style={[styles.savingsBanner, { marginTop: SPACING.md, backgroundColor: '#E0F7FA' }]}>
//           <Text style={[styles.savingsText, { color: COLORS.info }]}>You are saving ₹{totalSavings} with this order!</Text>
//         </View>

//         {/* Cancellation Policy */}
//         <View style={styles.policySection}>
//           <Text style={styles.policyTitle}>Cancellation policy</Text>
//           <Text style={styles.policyText}>You can cancel your order for free within the first 90 seconds. After that, a cancellation fee will apply.</Text>
//         </View>
//       </ScrollView>

//       {/* Address Overlay mock if we scroll */}
//       {/* Instead we put Address in a floating View or inside scroll? Image shows address at the bottom of the screen above footer in Image 1 */}
//       {/* In image 1, the address "Deliver to Home" is a persistent bottom sheet above the "To Pay" block */}
//       <View style={styles.persistentAddressContainer}>
//         <View style={styles.addressInfo}>
//           <MapPin size={24} color={COLORS.info} fill={COLORS.info} />
//           <View style={styles.addressTextContainer}>
//             <Text style={styles.addressTitle}>Deliver to <Text style={{ fontWeight: 'bold' }}>Home</Text></Text>
//             <Text style={styles.addressText} numberOfLines={1}>Plot no.10, Khasra no.873, Rawli Mehd...</Text>
//           </View>
//           <TouchableOpacity onPress={() => setAddressVisible(true)}>
//             <Text style={styles.changeText}>Change</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Footer / CTA */}
//       <View style={styles.footer}>
//         <View>
//           <Text style={styles.toPayLabel}>To Pay</Text>
//           <Text style={styles.toPayValue}>₹{totalPayable}</Text>
//         </View>
//         <TouchableOpacity
//           style={[styles.proceedButton, totalPayable <= 0 && { opacity: 0.5 }]}
//           onPress={() => Alert.alert('Aforro', 'Order Placed Successfully!')}
//           disabled={totalPayable <= 0}
//         >
//           <Text style={styles.proceedButtonText}>Proceed</Text>
//         </TouchableOpacity>
//       </View>

//       <AddressModal visible={addressVisible} onClose={() => setAddressVisible(false)} />
//     </SafeAreaView>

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
//     paddingHorizontal: SPACING.lg,
//     paddingVertical: SPACING.md,
//     backgroundColor: COLORS.white,
//     borderBottomLeftRadius: SPACING.lg,
//     borderBottomRightRadius: SPACING.lg,
//     elevation: 2
//   },
//   backButton: {
//     padding: 2,
//   },
//   headerTitle: {
//     fontSize: FONT_SIZE.lg,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//   },
//   scrollContent: {
//     paddingBottom: 200, // accommodate bottom layout
//   },
//   savingsBanner: {
//     backgroundColor: COLORS.infoLight,
//     paddingVertical: SPACING.md,
//     alignItems: 'center',
//     marginVertical: SPACING.lg,
//     width: '90%',
//     alignSelf: 'center',
//     borderRadius: BORDER_RADIUS.md,
//     elevation: 1
//   },
//   savingsText: {
//     color: COLORS.info,
//     fontSize: FONT_SIZE.sm,
//     fontWeight: FONT_WEIGHT.semiBold,

//   },
//   warningBanner: {
//     backgroundColor: COLORS.warningLight,
//     borderWidth: 1,
//     borderColor: COLORS.warningBorder,
//     borderRadius: BORDER_RADIUS.lg,
//     marginHorizontal: SPACING.lg,
//     padding: SPACING.md,
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginBottom: SPACING.lg,
//   },
//   warningText: {
//     color: COLORS.textSecondary,
//     fontSize: FONT_SIZE.sm,
//     fontWeight: FONT_WEIGHT.regular,
//     marginLeft: SPACING.lg
//   },
//   outOfStockContainer: {
//     backgroundColor: COLORS.white,
//     marginHorizontal: SPACING.lg,
//     borderRadius: BORDER_RADIUS.md,
//     marginBottom: SPACING.md,
//     overflow: 'hidden',
//   },
//   outOfStockHeader: {
//     backgroundColor: COLORS.errorLight,
//     paddingVertical: SPACING.sm,
//     alignItems: 'center',
//   },
//   outOfStockTitle: {
//     color: COLORS.error,
//     fontWeight: FONT_WEIGHT.bold,
//   },
//   outOfStockContent: {
//     flexDirection: 'row',
//     padding: SPACING.md,
//     alignItems: 'center',
//   },
//   oosImage: {
//     width: 48,
//     height: 48,
//     borderRadius: BORDER_RADIUS.sm,
//   },
//   oosInfo: {
//     flex: 1,
//     marginLeft: SPACING.md,
//     opacity: 0.5,
//   },
//   oosName: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.medium,
//     color: COLORS.text,
//   },
//   oosWeight: {
//     fontSize: FONT_SIZE.xs,
//     color: COLORS.textLight,
//   },
//   deleteButton: {
//     borderWidth: 1,
//     borderColor: COLORS.primary,
//     borderRadius: BORDER_RADIUS.sm,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: 6,
//   },
//   deleteButtonText: {
//     color: COLORS.primary,
//     fontWeight: FONT_WEIGHT.medium,
//     fontSize: FONT_SIZE.sm,
//   },
//   section: {
//     paddingHorizontal: SPACING.lg,
//   },
//   couponSection: {
//     backgroundColor: COLORS.white,
//     padding: SPACING.lg,
//     marginTop: SPACING.sm,
//   },
//   couponHeader: {
//     alignItems: 'center',
//     marginBottom: SPACING.md,
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.border,
//     paddingBottom: SPACING.sm,
//     borderStyle: 'dashed',
//   },
//   couponTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   percentIcon: {
//     width: 14, height: 14, backgroundColor: COLORS.info, borderRadius: 7, marginHorizontal: 8,
//   },
//   couponTitle: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.info,
//   },
//   cashbackBanner: {
//     flexDirection: 'row',
//     marginTop: SPACING.md,
//     backgroundColor: COLORS.background,
//     padding: SPACING.md,
//     borderRadius: BORDER_RADIUS.md,
//     alignItems: 'center',
//   },
//   cashbackIcon: {
//     width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.info, marginRight: SPACING.md,
//   },
//   cashbackTitle: {
//     fontSize: FONT_SIZE.sm,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//   },
//   cashbackSubtitle: {
//     fontSize: 10,
//     color: COLORS.textSecondary,
//     marginTop: 2,
//   },
//   billingSection: {
//     backgroundColor: COLORS.white,
//     padding: SPACING.lg,
//     marginTop: SPACING.sm,
//   },
//   billingTitle: {
//     fontSize: FONT_SIZE.lg,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//     marginBottom: SPACING.md,
//   },
//   billingRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: SPACING.md,
//   },
//   rowWithIcon: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   numberIcon: {
//     width: 14, height: 14, borderRadius: 7, backgroundColor: COLORS.textLight, justifyContent: 'center', alignItems: 'center', marginRight: 8,
//   },
//   numberIconText: {
//     fontSize: 8, color: COLORS.white, fontWeight: 'bold'
//   },
//   tagLabel: {
//     backgroundColor: '#FFF2CC',
//     paddingHorizontal: 4,
//     borderRadius: 2,
//     marginLeft: SPACING.sm,
//   },
//   tagText: {
//     fontSize: 8,
//     color: '#D68910',
//   },
//   billingLabel: {
//     fontSize: FONT_SIZE.sm,
//     color: COLORS.text,
//   },
//   deliveryFeeSub: {
//     fontSize: 10,
//     color: COLORS.warning,
//   },
//   billingValue: {
//     fontSize: FONT_SIZE.sm,
//     color: COLORS.text,
//   },
//   totalRow: {
//     marginTop: SPACING.sm,
//     paddingTop: SPACING.md,
//     borderTopWidth: 1,
//     borderTopColor: COLORS.border,
//     paddingBottom: 0,
//     marginBottom: 0,
//   },
//   totalLabel: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//   },
//   totalValue: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//   },
//   policySection: {
//     padding: SPACING.lg,
//   },
//   policyTitle: {
//     fontSize: FONT_SIZE.md,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.text,
//     marginBottom: SPACING.xs,
//   },
//   policyText: {
//     fontSize: FONT_SIZE.xs,
//     color: COLORS.textSecondary,
//     lineHeight: 16,
//   },
//   persistentAddressContainer: {
//     position: 'absolute',
//     bottom: 80, // Above footer
//     left: 0,
//     right: 0,
//     backgroundColor: COLORS.white,
//     paddingHorizontal: SPACING.lg,
//     paddingTop: SPACING.md,
//     paddingBottom: SPACING.lg,
//     borderTopLeftRadius: BORDER_RADIUS.lg,
//     borderTopRightRadius: BORDER_RADIUS.lg,
//     shadowColor: COLORS.black,
//     shadowOffset: { width: 0, height: -4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//     elevation: 20,
//   },
//   addressInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   addressTextContainer: {
//     flex: 1,
//     marginLeft: SPACING.md,
//   },
//   addressTitle: {
//     color: COLORS.text,
//     fontSize: FONT_SIZE.md,
//   },
//   addressText: {
//     color: COLORS.textSecondary,
//     fontSize: FONT_SIZE.xs,
//     marginTop: 2,
//   },
//   changeText: {
//     color: COLORS.primary,
//     fontSize: FONT_SIZE.sm,
//     fontWeight: FONT_WEIGHT.bold,
//   },
//   footer: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: COLORS.white,
//     padding: SPACING.lg,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   toPayLabel: {
//     fontSize: 10,
//     color: COLORS.textSecondary,
//   },
//   toPayValue: {
//     fontSize: FONT_SIZE.xl,
//     fontWeight: FONT_WEIGHT.bold,
//     color: COLORS.textLight,
//   },
//   proceedButton: {
//     backgroundColor: COLORS.savings,
//     paddingHorizontal: SPACING.xxl * 1.5,
//     paddingVertical: SPACING.md,
//     borderRadius: BORDER_RADIUS.md,
//   },
//   proceedButtonText: {
//     color: COLORS.white,
//     fontSize: FONT_SIZE.lg,
//     fontWeight: FONT_WEIGHT.bold,
//   },
// });





import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  StatusBar,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { ChevronLeft, MapPin } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootState } from '../store';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';
import { CartItem } from '../components/CartItem';
import { ForgetSection } from '../components/ForgetSection';
import { AddressModal } from '../components/AddressModal';
import { CouponSection } from '../components/CouponSection';
import { DeliveryInstructions } from '../components/DeliveryInstructions';
import { FORGET_PRODUCTS, SIMILAR_PRODUCTS, PRODUCTS } from '../data/dummy';
import { deleteFromCart, clearCart } from '../store/cartSlice';
import AlertSign from '../assets/icons/AlertSign';

const PLATFORM_FEE = 20;
const DELIVERY_THRESHOLD = 500;

export const CartScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.cart);
  const [addressVisible, setAddressVisible] = React.useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalDiscount = items.reduce(
    (sum, item) =>
      sum + (item.product.originalPrice - item.product.price) * item.quantity,
    0,
  );
  const deliveryFee = subtotal >= DELIVERY_THRESHOLD ? 0 : 40;
  const totalPayable = subtotal - totalDiscount + deliveryFee + PLATFORM_FEE;
  const totalSavings = totalDiscount;

  const outOfStockItem = PRODUCTS.find(p => p.outOfStock);

  const handleProceed = () => {
    if (items.length === 0) return;
    Alert.alert('Aforro', 'Order Placed Successfully!', [
      {
        text: 'OK',
        onPress: () => dispatch(clearCart()),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft color={COLORS.black} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Cart</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {totalSavings > 0 && (
          <View style={styles.savingsBanner}>
            <Text style={styles.savingsText}>You are saving ₹{totalSavings} with this order!</Text>
          </View>
        )}

        <View style={styles.warningBanner}>
          <AlertSign />
          <View style={{ flex: 1, marginLeft: SPACING.sm }}>
            <Text style={styles.warningText}>Your order might be delayed due to high demand</Text>
          </View>
        </View>

        {outOfStockItem && (
          <View style={styles.outOfStockContainer}>
            <View style={styles.outOfStockHeader}>
              <Text style={styles.outOfStockTitle}>This item is out of stock</Text>
            </View>
            <View style={styles.outOfStockContent}>
              <Image
                source={
                  typeof outOfStockItem.image === 'string'
                    ? { uri: outOfStockItem.image }
                    : outOfStockItem.image
                }
                style={styles.oosImage}
                resizeMode="cover"
              />
              <View style={styles.oosInfo}>
                <Text style={styles.oosName} numberOfLines={2}>{outOfStockItem.name}</Text>
                <Text style={styles.oosWeight}>{outOfStockItem.weight}</Text>
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => dispatch(deleteFromCart(outOfStockItem.id))}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {outOfStockItem && (
          <ForgetSection title="Similar items" products={SIMILAR_PRODUCTS} />
        )}

        <View style={styles.section}>
          {items.length === 0 ? (
            <View style={styles.emptyCart}>
              <Text style={styles.emptyCartText}>Your cart is empty</Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.emptyCartAction}>Start Shopping →</Text>
              </TouchableOpacity>
            </View>
          ) : (
            items.map((item) => <CartItem key={item.product.id} item={item} />)
          )}
        </View>

        <ForgetSection title="Did you forget?" products={FORGET_PRODUCTS} />

        <View style={styles.couponSection}>
          <View style={styles.couponHeader}>
            <View style={styles.couponTitleRow}>
              <View style={styles.percentIcon} />
              <Text style={styles.couponTitle}>Top coupons for you</Text>
              <View style={styles.percentIcon} />
            </View>
          </View>
          <CouponSection />
          <View style={styles.cashbackBanner}>
            <View style={styles.cashbackIcon} />
            <View>
              <Text style={styles.cashbackTitle}>Yay! You've received a cashback of ₹200</Text>
              <Text style={styles.cashbackSubtitle}>The cashback will be added in your Aforro wallet</Text>
            </View>
          </View>
        </View>

        <DeliveryInstructions />

        <View style={styles.billingSection}>
          <View style={styles.billingRow}>
            <View style={styles.rowWithIcon}>
              <View style={styles.numberIcon}><Text style={styles.numberIconText}>1</Text></View>
              <Text style={styles.billingLabel}>Item total</Text>
              {totalSavings > 0 && (
                <View style={styles.tagLabel}>
                  <Text style={styles.tagText}>Saved ₹{totalSavings}</Text>
                </View>
              )}
            </View>
            <Text style={styles.billingValue}>₹{subtotal}</Text>
          </View>

          <View style={styles.billingRow}>
            <View style={styles.rowWithIcon}>
              <View style={styles.numberIcon}><Text style={styles.numberIconText}>2</Text></View>
              <View>
                <Text style={styles.billingLabel}>Delivery fee</Text>
                {deliveryFee > 0 && (
                  <Text style={styles.deliveryFeeSub}>
                    Add items worth ₹{DELIVERY_THRESHOLD - subtotal} for free delivery
                  </Text>
                )}
              </View>
            </View>
            {deliveryFee === 0 ? (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.billingValue, { textDecorationLine: 'line-through', color: COLORS.textLight, marginRight: 4 }]}>₹40</Text>
                <Text style={[styles.billingValue, { color: COLORS.primary }]}>FREE</Text>
              </View>
            ) : (
              <Text style={styles.billingValue}>₹{deliveryFee}</Text>
            )}
          </View>

          {totalDiscount > 0 && (
            <View style={styles.billingRow}>
              <View style={styles.rowWithIcon}>
                <View style={styles.numberIcon}><Text style={styles.numberIconText}>3</Text></View>
                <Text style={styles.billingLabel}>Discount</Text>
              </View>
              <Text style={[styles.billingValue, { color: COLORS.primary }]}>-₹{totalDiscount}</Text>
            </View>
          )}

          <View style={styles.billingRow}>
            <View style={styles.rowWithIcon}>
              <View style={styles.numberIcon}><Text style={styles.numberIconText}>4</Text></View>
              <Text style={styles.billingLabel}>Platform fee</Text>
            </View>
            <Text style={styles.billingValue}>₹{PLATFORM_FEE}</Text>
          </View>

          <View style={[styles.billingRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total payable amount</Text>
            <Text style={styles.totalValue}>₹{totalPayable}</Text>
          </View>
        </View>

        {totalSavings > 0 && (
          <View style={[styles.savingsBanner, { marginTop: SPACING.md, backgroundColor: '#E0F7FA' }]}>
            <Text style={[styles.savingsText, { color: COLORS.info }]}>
              You are saving ₹{totalSavings} with this order!
            </Text>
          </View>
        )}

        <View style={styles.policySection}>
          <Text style={styles.policyTitle}>Cancellation policy</Text>
          <Text style={styles.policyText}>
            You can cancel your order for free within the first 90 seconds. After that, a cancellation fee will apply.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.persistentAddressContainer}>
        <View style={styles.addressInfo}>
          <MapPin size={24} color={COLORS.info} fill={COLORS.info} />
          <View style={styles.addressTextContainer}>
            <Text style={styles.addressTitle}>
              Deliver to <Text style={{ fontWeight: 'bold' }}>Home</Text>
            </Text>
            <Text style={styles.addressText} numberOfLines={1}>
              Plot no.10, Khasra no.873, Rawli Mehd...
            </Text>
          </View>
          <TouchableOpacity onPress={() => setAddressVisible(true)}>
            <Text style={styles.changeText}>Change</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <View>
          <Text style={styles.toPayLabel}>To Pay</Text>
          <Text style={styles.toPayValue}>₹{items.length > 0 ? totalPayable : 0}</Text>
        </View>
        <TouchableOpacity
          style={[styles.proceedButton, items.length === 0 && { opacity: 0.5 }]}
          onPress={handleProceed}
          disabled={items.length === 0}
        >
          <Text style={styles.proceedButtonText}>Proceed</Text>
        </TouchableOpacity>
      </View>

      <AddressModal visible={addressVisible} onClose={() => setAddressVisible(false)} />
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
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: SPACING.lg,
    borderBottomRightRadius: SPACING.lg,
    elevation: 2,
  },
  backButton: {
    padding: 2,
  },
  headerTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  scrollContent: {
    paddingBottom: 200,
  },
  savingsBanner: {
    backgroundColor: COLORS.infoLight,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  savingsText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF8E1',
    padding: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  warningText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.warning,
  },
  outOfStockContainer: {
    backgroundColor: COLORS.white,
    marginTop: SPACING.sm,
  },
  outOfStockHeader: {
    backgroundColor: COLORS.errorLight,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  outOfStockTitle: {
    color: COLORS.error,
    fontWeight: FONT_WEIGHT.bold,
  },
  outOfStockContent: {
    flexDirection: 'row',
    padding: SPACING.md,
    alignItems: 'center',
  },
  oosImage: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.sm,
  },
  oosInfo: {
    flex: 1,
    marginLeft: SPACING.md,
    opacity: 0.5,
  },
  oosName: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.text,
  },
  oosWeight: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  deleteButtonText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
    fontSize: FONT_SIZE.sm,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
  },
  emptyCart: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  emptyCartText: {
    fontSize: FONT_SIZE.lg,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  emptyCartAction: {
    fontSize: FONT_SIZE.md,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.bold,
  },
  couponSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginTop: SPACING.sm,
  },
  couponHeader: {
    alignItems: 'center',
    marginBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: SPACING.sm,
    borderStyle: 'dashed',
  },
  couponTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  percentIcon: {
    width: 14,
    height: 14,
    backgroundColor: COLORS.info,
    borderRadius: 7,
    marginHorizontal: 8,
  },
  couponTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.info,
  },
  cashbackBanner: {
    flexDirection: 'row',
    marginTop: SPACING.md,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  cashbackIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.info,
    marginRight: SPACING.md,
  },
  cashbackTitle: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  cashbackSubtitle: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  billingSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginTop: SPACING.sm,
  },
  billingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  rowWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  numberIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.textLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  numberIconText: {
    fontSize: 8,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  tagLabel: {
    backgroundColor: '#FFF2CC',
    paddingHorizontal: 4,
    borderRadius: 2,
    marginLeft: SPACING.sm,
  },
  tagText: {
    fontSize: 8,
    color: '#D68910',
  },
  billingLabel: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.text,
  },
  deliveryFeeSub: {
    fontSize: 10,
    color: COLORS.warning,
  },
  billingValue: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.text,
  },
  totalRow: {
    marginTop: SPACING.sm,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  totalValue: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  policySection: {
    padding: SPACING.lg,
  },
  policyTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  policyText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  persistentAddressContainer: {
    position: 'absolute',
    bottom: 76,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderTopRightRadius: BORDER_RADIUS.lg,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20,
  },
  addressInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressTextContainer: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  addressTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
  },
  addressText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  changeText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.bold,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toPayLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  toPayValue: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  proceedButton: {
    backgroundColor: COLORS.savings,
    paddingHorizontal: SPACING.xxl * 1.5,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  proceedButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
  },
});
