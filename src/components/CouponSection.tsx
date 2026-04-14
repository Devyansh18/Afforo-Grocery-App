import React from 'react';
import { View, Text, StyleSheet, Image, FlatList } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';

const COUPONS = [
  { id: '1', code: 'ABCDEFGH', desc: 'Upto ₹120 on orders above ₹1200', icon: '🎁' },
  { id: '2', code: 'WELCOME10', desc: '10% cashback on first order', icon: '🛒' },
];

export const CouponSection: React.FC = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={COUPONS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.couponCard}>
            <View style={styles.left}>
              <Text style={styles.icon}>{item.icon}</Text>
              <View style={styles.textContainer}>
                <Text style={styles.code}>{item.code}</Text>
                <Text style={styles.desc}>{item.desc}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.applyButton}>
              <Text style={styles.applyText}>APPLY</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

// Add TouchableOpacity to imports
import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.sm,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
  },
  couponCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.md,
    width: 280,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 24,
    marginRight: SPACING.sm,
  },
  textContainer: {
    flex: 1,
  },
  code: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  desc: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  applyButton: {
    marginLeft: SPACING.sm,
  },
  applyText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.bold,
  },
});
