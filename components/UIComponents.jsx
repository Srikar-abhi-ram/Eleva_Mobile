import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/theme';

// Gradient Background Component
export const GradientBackground = ({ children, style }) => {
  const { theme } = useTheme();
  
  return (
    <LinearGradient
      colors={[theme.background.gradient.start, theme.background.gradient.end]}
      style={[styles.gradient, style]}
    >
      {children}
    </LinearGradient>
  );
};

// Custom Button Component
export const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  loading = false,
  icon = null,
  style = {},
}) => {
  const { theme } = useTheme();
  
  // Button variants
  const variantStyles = {
    primary: {
      backgroundColor: theme.primary,
      textColor: '#FFFFFF',
    },
    secondary: {
      backgroundColor: theme.secondary,
      textColor: '#FFFFFF',
    },
    outline: {
      backgroundColor: 'transparent',
      textColor: theme.primary,
      borderColor: theme.primary,
      borderWidth: 1,
    },
    ghost: {
      backgroundColor: 'transparent',
      textColor: theme.text.primary,
    },
  };
  
  // Button sizes
  const sizeStyles = {
    small: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      fontSize: 14,
    },
    medium: {
      paddingVertical: 12,
      paddingHorizontal: 24,
      fontSize: 16,
    },
    large: {
      paddingVertical: 16,
      paddingHorizontal: 32,
      fontSize: 18,
    },
  };
  
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        { backgroundColor: variantStyles[variant].backgroundColor },
        { paddingVertical: sizeStyles[size].paddingVertical, paddingHorizontal: sizeStyles[size].paddingHorizontal },
        disabled && styles.buttonDisabled,
        variantStyles[variant].borderColor && { borderColor: variantStyles[variant].borderColor, borderWidth: variantStyles[variant].borderWidth },
        style,
      ]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={variantStyles[variant].textColor} size="small" />
      ) : (
        <View style={styles.buttonContent}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={[
            styles.buttonText,
            { color: variantStyles[variant].textColor, fontSize: sizeStyles[size].fontSize },
            disabled && styles.buttonTextDisabled,
          ]}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

// Card Component
export const Card = ({ children, style, onPress }) => {
  const { theme } = useTheme();
  
  const CardComponent = onPress ? TouchableOpacity : View;
  
  return (
    <CardComponent
      style={[
        styles.card,
        {
          backgroundColor: theme.background.card,
          shadowColor: theme.shadow.color,
          shadowOpacity: theme.shadow.opacity,
          borderColor: theme.border,
        },
        style,
      ]}
      onPress={onPress}
      activeOpacity={onPress ? 0.9 : 1}
    >
      {children}
    </CardComponent>
  );
};

// Section Title Component
export const SectionTitle = ({ title, subtitle, action, style }) => {
  const { theme } = useTheme();
  
  return (
    <View style={[styles.sectionHeader, style]}>
      <View>
        <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>{title}</Text>
        {subtitle && <Text style={[styles.sectionSubtitle, { color: theme.text.secondary }]}>{subtitle}</Text>}
      </View>
      {action}
    </View>
  );
};

// Input Field Component
export const InputField = ({ 
  label, 
  value, 
  onChangeText, 
  placeholder, 
  secureTextEntry = false,
  error = null,
  icon = null,
  style = {},
  ...props 
}) => {
  const { theme } = useTheme();
  
  return (
    <View style={[styles.inputContainer, style]}>
      {label && <Text style={[styles.inputLabel, { color: theme.text.secondary }]}>{label}</Text>}
      <View style={[
        styles.inputWrapper,
        { 
          borderColor: error ? theme.secondary : theme.border,
          backgroundColor: theme.background.card,
        }
      ]}>
        {icon && <View style={styles.inputIcon}>{icon}</View>}
        <TextInput
          style={[
            styles.input,
            { color: theme.text.primary },
            icon && styles.inputWithIcon,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.text.secondary + '80'}
          secureTextEntry={secureTextEntry}
          {...props}
        />
      </View>
      {error && <Text style={[styles.errorText, { color: theme.secondary }]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontWeight: '600',
  },
  buttonTextDisabled: {
    opacity: 0.8,
  },
  iconContainer: {
    marginRight: 8,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 0.5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  sectionSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    height: 50,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 16,
    fontSize: 16,
  },
  inputWithIcon: {
    paddingLeft: 8,
  },
  inputIcon: {
    paddingLeft: 16,
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
  },
});