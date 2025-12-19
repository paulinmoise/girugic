import React, { useEffect, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { tokens } from '../../theme/tokens';
import { useTheme } from '../../theme/ThemeProvider';

const { width, height } = Dimensions.get('window');

export const SplashScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<any>();

  // Animations
  const floatAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const shimmerAnim = useRef(new Animated.Value(-width)).current;
  
  // Loading dots
  const dot1 = useRef(new Animated.Value(0.3)).current;
  const dot2 = useRef(new Animated.Value(0.3)).current;
  const dot3 = useRef(new Animated.Value(0.3)).current;

  const textTranslateY = useMemo(() => {
    return fadeAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [20, 0],
    });
  }, [fadeAnim]);

  useEffect(() => {
    // 1. Fade In Up
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
      // RN's built-in Easing API doesn't consistently expose Easing.cubic across versions.
      // Use the style-guide easing curve: cubic-bezier(0.2, 0.8, 0.2, 1)
      easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    }).start();

    // 2. Float Animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 1500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.bezier(0.2, 0.8, 0.2, 1)),
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.bezier(0.2, 0.8, 0.2, 1)),
        }),
      ])
    ).start();

    // 3. Pulse Animation for Logo Accent
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 4. Shimmer Animation
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: width,
        duration: 2500,
        useNativeDriver: true,
        easing: Easing.linear,
      })
    ).start();

    // 5. Loading Dots
    const pulseDot = (dot: Animated.Value, delay: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0.3, duration: 400, useNativeDriver: true }),
          Animated.delay(600), // Wait for others
        ])
      ).start();
    };

    pulseDot(dot1, 0);
    pulseDot(dot2, 200);
    pulseDot(dot3, 400);
  }, [fadeAnim, floatAnim, pulseAnim, shimmerAnim, dot1, dot2, dot3]);

  useEffect(() => {
    // Navigation Mock
    const timer = setTimeout(() => {
      navigation.replace('LoginChooser');
    }, 4000); // 4 seconds splash

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={[styles.container, { backgroundColor: tokens.color.brand.offWhite }]}>
      {/* Background Blobs */}
      <View style={StyleSheet.absoluteFill}>
        <View style={[styles.blob, { backgroundColor: tokens.color.brand.sky, top: 80, right: -40, width: 250, height: 250, opacity: 0.05 }]} />
        <View style={[styles.blob, { backgroundColor: tokens.color.brand.navy, bottom: 120, left: -30, width: 280, height: 280, opacity: 0.05 }]} />
        <View style={[styles.blob, { backgroundColor: tokens.color.brand.gold, top: height / 2 - 150, left: width / 2 - 150, width: 300, height: 300, opacity: 0.05 }]} />
      </View>

      {/* Shimmer Overlay */}
      <Animated.View style={[styles.shimmerContainer, { transform: [{ translateX: shimmerAnim }] }]}>
        <LinearGradient
          colors={['transparent', 'rgba(87,184,255,0.1)', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.shimmer}
        />
      </Animated.View>

      <SafeAreaView style={styles.content}>
        <View style={{ flex: 1 }} />

        {/* Main Logo Container */}
        <Animated.View style={[styles.logoContainer, { transform: [{ translateY: floatAnim }, { scale: fadeAnim }] }]}>
            {/* Glow Behind */}
            <View style={styles.logoGlow} />
            
            {/* Logo Card */}
            <View style={styles.logoCard}>
                <Svg width="100" height="100" viewBox="0 0 140 140">
                    <Defs>
                        <SvgLinearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <Stop offset="0%" stopColor="#102A43" stopOpacity="1" />
                            <Stop offset="100%" stopColor="#243B53" stopOpacity="1" />
                        </SvgLinearGradient>
                        <SvgLinearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <Stop offset="0%" stopColor="#38BDF8" stopOpacity="1" />
                            <Stop offset="100%" stopColor="#0EA5E9" stopOpacity="1" />
                        </SvgLinearGradient>
                    </Defs>
                    
                    <Circle cx="70" cy="70" r="60" fill="url(#logoGradient)" opacity="0.1" />
                    <Path d="M 70 25 L 85 45 L 70 65 L 55 45 Z" fill="url(#logoGradient)" opacity="0.8" />
                    <Circle cx="70" cy="70" r="35" fill="none" stroke="url(#logoGradient)" strokeWidth="3" />
                    <Path d="M 45 70 L 70 95 L 95 70" fill="none" stroke="url(#logoGradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    
                    {/* Animated Accent Dot */}
                    {/* Note: React Native SVG animations are tricky with native driver. 
                        We'll use a simple circle here and maybe animate opacity if needed, 
                        but standard SVG animation tags don't always work in RN. 
                        Using a static dot for reliability or wrapping in Animated.View if needed.
                    */}
                    <Circle cx="95" cy="45" r="8" fill="url(#accentGradient)" />
                </Svg>
                
                {/* 'G' Text Overlay or inside SVG - SVG text support varies. 
                    Let's use RN Text absolutely positioned for crispness if SVG text is finicky. 
                    Actually, SVG Text is fine usually.
                */}
                <View style={styles.gTextContainer}>
                     <Text style={styles.gText}>G</Text>
                </View>
            </View>
        </Animated.View>

        <Animated.View style={[styles.textBlock, { opacity: fadeAnim, transform: [{ translateY: textTranslateY }] }]}>
            <Text style={styles.title}>Girugi</Text>
            <View style={styles.subtitleRow}>
                <LinearGradient colors={['transparent', tokens.color.brand.sky, 'transparent']} start={{x:0, y:0}} end={{x:1, y:0}} style={styles.line} />
                <Text style={styles.subtitle}>Korea Life Hub</Text>
                <LinearGradient colors={['transparent', tokens.color.brand.sky, 'transparent']} start={{x:0, y:0}} end={{x:1, y:0}} style={styles.line} />
            </View>
        </Animated.View>

        <Animated.View style={[styles.taglinePill, { opacity: fadeAnim }]}>
            <LinearGradient
                colors={['#F0F4F8', '#F0F9FF']} // Navy 50 -> Sky 50
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill} 
            />
            <Text style={styles.tagline}>Your Gateway to Korean Life</Text>
        </Animated.View>

        <View style={{ flex: 1 }} />

        {/* Loading Indicator */}
        <Animated.View style={[styles.loadingContainer, { opacity: fadeAnim }]}>
            <View style={styles.dotsRow}>
                <Animated.View style={[styles.dot, { opacity: dot1, transform: [{ scale: dot1 }] }]} />
                <Animated.View style={[styles.dot, { opacity: dot2, transform: [{ scale: dot2 }] }]} />
                <Animated.View style={[styles.dot, { opacity: dot3, transform: [{ scale: dot3 }] }]} />
            </View>
            
            <View style={styles.progressBar}>
                <LinearGradient
                    colors={[tokens.color.brand.sky, tokens.color.brand.navy]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.progressFill}
                />
            </View>
            
            <Text style={styles.loadingText}>LOADING EXPERIENCE</Text>
        </Animated.View>

        {/* Version Info */}
        <Animated.View style={[styles.versionInfo, { opacity: fadeAnim }]}>
            <Text style={styles.versionText}>v1.0.0</Text>
            <View style={styles.versionDot} />
            <Text style={styles.versionText}>© 2024 Girugi</Text>
        </Animated.View>

      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: tokens.space[8],
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  shimmerContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: width,
    zIndex: 5,
  },
  shimmer: {
    flex: 1,
    width: width,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: tokens.space[8],
  },
  logoGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 40,
    backgroundColor: 'rgba(56, 189, 248, 0.2)', // Sky tint
    shadowColor: tokens.color.brand.sky,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  logoCard: {
    width: 140,
    height: 140,
    borderRadius: 32, // rounded-3xl approx 24-32
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  gTextContainer: {
    position: 'absolute',
    top: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gText: {
    fontSize: 32,
    fontWeight: '800',
    color: tokens.color.brand.navy,
  },
  textBlock: {
    alignItems: 'center',
    marginBottom: tokens.space[8],
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: tokens.color.brand.navy,
    letterSpacing: -1,
    marginBottom: tokens.space[3],
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.space[2],
  },
  line: {
    width: 48,
    height: 1,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(3,34,81,0.7)', // Navy muted
    letterSpacing: 0.5,
  },
  taglinePill: {
    marginTop: tokens.space[8],
    paddingHorizontal: tokens.space[6],
    paddingVertical: tokens.space[4],
    borderRadius: tokens.radius.md,
    overflow: 'hidden', // for gradient bg
    borderWidth: 1,
    borderColor: 'rgba(3,34,81,0.05)',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '600',
    color: tokens.color.brand.navy,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    gap: tokens.space[4],
    marginBottom: tokens.space[8],
  },
  dotsRow: {
    flexDirection: 'row',
    gap: tokens.space[2],
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: tokens.color.brand.sky,
  },
  progressBar: {
    width: 192,
    height: 4,
    backgroundColor: 'rgba(3,34,81,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    width: '100%',
    height: '100%',
  },
  loadingText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(3,34,81,0.4)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  versionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.space[2],
    opacity: 0.6,
  },
  versionText: {
    fontSize: 12,
    color: tokens.color.brand.navy,
  },
  versionDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: tokens.color.brand.navy,
  },
});
