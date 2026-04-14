import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { BellOff, PhoneOff, UserCheck } from 'lucide-react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';

export const DeliveryInstructions: React.FC = () => {
  const [activeInstruction, setActiveInstruction] = useState<string | null>(null);
  const [customInstruction, setCustomInstruction] = useState('');

  const instructions = [
    { id: 'no_bell', icon: BellOff, label: "Don't ring the bell" },
    { id: 'no_call', icon: PhoneOff, label: "Don't call" },
    { id: 'guard', icon: UserCheck, label: "Leave order with guard" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delivery instructions</Text>
      <View style={styles.optionsContainer}>
        {instructions.map((inst) => (
          <TouchableOpacity
            key={inst.id}
            style={[
              styles.optionButton,
              activeInstruction === inst.id && styles.optionButtonActive
            ]}
            onPress={() => setActiveInstruction(inst.id === activeInstruction ? null : inst.id)}
            activeOpacity={0.7}
          >
            <inst.icon
              size={12}
              color={activeInstruction === inst.id ? COLORS.primary : COLORS.textSecondary}
            />
            <Text
              style={[
                styles.optionText,
                activeInstruction === inst.id && styles.optionTextActive
              ]}
            >
              {inst.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={styles.textInput}
        placeholder="Type in any other instructions..."
        placeholderTextColor={COLORS.textLight}
        value={customInstruction}
        onChangeText={setCustomInstruction}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginTop: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  optionButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.savingsLight,
  },
  optionText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginLeft: 4,
    fontWeight: FONT_WEIGHT.medium,
  },
  optionTextActive: {
    color: COLORS.primary,
  },
  textInput: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.text,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
});
