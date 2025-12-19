import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { tokens } from '../theme/tokens';
import { SafeAreaView } from 'react-native-safe-area-context';

type ToastType = 'success' | 'error' | 'info';

interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType>({ showToast: () => {} });

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const theme = useTheme();

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => {
      const newToasts = [...prev, { id, message, type }];
      if (newToasts.length > 2) return newToasts.slice(newToasts.length - 2);
      return newToasts;
    });

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000); 
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <View style={styles.container} pointerEvents="none">
        <SafeAreaView edges={['bottom']}>
            {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} theme={theme} />
            ))}
        </SafeAreaView>
      </View>
    </ToastContext.Provider>
  );
};

const ToastItem = ({ toast, theme }: { toast: ToastMessage; theme: any }) => {
  const opacity = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: tokens.motion.fast,
      useNativeDriver: true,
    }).start();
  }, []);

  const getColors = () => {
    switch (toast.type) {
      case 'success': return { bg: tokens.color.brand.blue, text: tokens.color.brand.offWhite };
      case 'error': return { bg: theme.error, text: tokens.color.brand.offWhite };
      case 'info': default: return { bg: tokens.color.brand.navy, text: tokens.color.brand.offWhite };
    }
  };

  const colors = getColors();

  return (
    <Animated.View style={[styles.toast, { backgroundColor: colors.bg, opacity }]}>
      <Text style={[styles.text, { color: colors.text }]}>{toast.message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: tokens.space[4],
    alignItems: 'center',
    zIndex: 9999,
  },
  toast: {
    paddingVertical: tokens.space[3],
    paddingHorizontal: tokens.space[4],
    borderRadius: tokens.radius.pill,
    marginBottom: tokens.space[2],
    minWidth: 200,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  text: {
    fontSize: tokens.type.body.size,
    fontWeight: '600',
    textAlign: 'center',
  },
});

