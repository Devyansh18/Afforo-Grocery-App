import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  small?: boolean;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  small = false,
}) => {
  return (
    <View style={[styles.container, small && styles.smallContainer]}>
      <TouchableOpacity 
        onPress={onDecrement} 
        style={[styles.button, small && styles.smallButton]}
        activeOpacity={0.7}
      >
        <Minus size={small ? 14 : 18} color={COLORS.primary} strokeWidth={2.5} />
      </TouchableOpacity>
      <View style={styles.quantityContainer}>
        <Text style={[styles.quantityText, small && styles.smallQuantityText]}>{quantity}</Text>
      </View>
      <TouchableOpacity 
        onPress={onIncrement} 
        style={[styles.button, small && styles.smallButton]}
        activeOpacity={0.7}
      >
        <Plus size={small ? 14 : 18} color={COLORS.primary} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.primary,
    height: 36,
  },
  smallContainer: {
    height: 28,
  },
  button: {
    paddingHorizontal: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  smallButton: {
    paddingHorizontal: SPACING.xs,
  },
  quantityContainer: {
    paddingHorizontal: SPACING.md,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
  },
  smallQuantityText: {
    fontSize: FONT_SIZE.sm,
  },
});
