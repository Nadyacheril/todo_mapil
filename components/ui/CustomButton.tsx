import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp,
  View,
} from 'react-native';
import Colors from '../../constants/colors';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
}) => {
  const getContainerStyle = (): StyleProp<ViewStyle> => {
    const base: ViewStyle = styles.container;
    const sizeStyle = styles[`size_${size}`];
    const variantStyle = styles[`variant_${variant}`];
    const disabledStyle = (disabled || loading) ? styles.disabled : {};

    return [base, sizeStyle, variantStyle, disabledStyle, style];
  };

  const getTextStyle = (): StyleProp<TextStyle> => {
    const base: TextStyle = styles.text;
    const sizeTextStyle = styles[`textSize_${size}`];
    const variantTextStyle = styles[`textVariant_${variant}`];
    const disabledTextStyle = (disabled || loading) ? styles.textDisabled : {};

    return [base, sizeTextStyle, variantTextStyle, disabledTextStyle, textStyle];
  };

  const getIndicatorColor = () => {
    if (variant === 'outline' || variant === 'ghost' || variant === 'secondary') {
      return Colors.primary;
    }
    return Colors.textWhite;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={getContainerStyle()}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getIndicatorColor()} />
      ) : (
        <View style={styles.contentRow}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={getTextStyle()}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: 8,
  },
  // Sizes
  size_small: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  size_medium: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  size_large: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
  },
  // Variants
  variant_primary: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  variant_secondary: {
    backgroundColor: Colors.primarySoft,
  },
  variant_outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  variant_danger: {
    backgroundColor: Colors.danger,
    shadowColor: Colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  variant_ghost: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.55,
    shadowOpacity: 0,
    elevation: 0,
  },
  // Typography
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  textSize_small: {
    fontSize: 13,
  },
  textSize_medium: {
    fontSize: 15,
  },
  textSize_large: {
    fontSize: 17,
  },
  textVariant_primary: {
    color: Colors.textWhite,
  },
  textVariant_secondary: {
    color: Colors.primary,
  },
  textVariant_outline: {
    color: Colors.primary,
  },
  textVariant_danger: {
    color: Colors.textWhite,
  },
  textVariant_ghost: {
    color: Colors.textSecondary,
  },
  textDisabled: {
    opacity: 0.9,
  },
});
