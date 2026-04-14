import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  FlatList,
  TextInput
} from 'react-native';
import { X, Search, MapPin, Navigation } from 'lucide-react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../theme/theme';

interface AddressModalProps {
  visible: boolean;
  onClose: () => void;
}

export const AddressModal: React.FC<AddressModalProps> = ({ visible, onClose }) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.content}>
              <View style={styles.header}>
                <Text style={styles.title}>Select a delivery address</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <X color={COLORS.black} size={24} />
                </TouchableOpacity>
              </View>

              <View style={styles.searchBar}>
                <Search color={COLORS.textSecondary} size={20} />
                <TextInput
                  placeholder="Search for area, street name..."
                  style={styles.searchInput}
                  placeholderTextColor={COLORS.textSecondary}
                />
              </View>

              <TouchableOpacity style={styles.currentLocation}>
                <Navigation color={COLORS.primary} size={20} fill={COLORS.primary} />
                <View style={styles.locationInfo}>
                  <Text style={styles.locationTitle}>Use current location</Text>
                  <Text style={styles.locationSubtitle}>Plot no.10, Khasra no.873, Rawli Mehd...</Text>
                </View>
              </TouchableOpacity>

              <View style={styles.sectionDivider}>
                <Text style={styles.dividerText}>SAVED ADDRESSES</Text>
              </View>

              <TouchableOpacity style={styles.savedAddress}>
                <MapPin color={COLORS.textSecondary} size={20} />
                <View style={styles.addressInfo}>
                  <Text style={styles.addressTitle}>Home</Text>
                  <Text style={styles.addressFull}>Plot no.10, Khasra no.873, Rawli Mehdipatnam, Hyderabad, Telangana 500028</Text>
                </View>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text,
  },
  closeButton: {
    padding: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
  },
  currentLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  locationInfo: {
    marginLeft: SPACING.md,
  },
  locationTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semiBold,
    color: COLORS.primary,
  },
  locationSubtitle: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  sectionDivider: {
    marginBottom: SPACING.lg,
  },
  dividerText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
  savedAddress: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.lg,
  },
  addressInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  addressTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semiBold,
    color: COLORS.text,
  },
  addressFull: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },
});
