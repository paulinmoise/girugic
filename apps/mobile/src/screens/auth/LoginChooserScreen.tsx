import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { FontAwesome6, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { tokens } from '../../theme/tokens';
import { useTheme } from '../../theme/ThemeProvider';

const { width } = Dimensions.get('window');

export const LoginChooserScreen = () => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const handleCreateAccount = () => {
    // Navigate to SignUp
    console.log('Navigate to SignUp');
    // navigation.navigate('SignUp');
  };

  const handleLogin = () => {
    // Navigate to Login
    console.log('Navigate to Login');
    // navigation.navigate('Login');
  };

  return (
    <View style={[styles.container, { backgroundColor: tokens.color.brand.offWhite }]}>
      <ScrollView 
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }} 
        showsVerticalScrollIndicator={false}
      >
        {/* 1) Hero Header */}
        <View style={styles.heroHeader}>
          <Image
            source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/84f57040b4-eedcbc6e0a3cecf6914b.png" }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(88, 86, 214, 0.4)', 'rgba(59, 130, 246, 0.5)']}
            style={StyleSheet.absoluteFill}
          />

          {/* Top Navigation */}
          <SafeAreaView style={styles.topNav}>
            <TouchableOpacity style={styles.glassIconBtn} onPress={() => navigation.goBack()}>
              <FontAwesome6 name="arrow-left" size={16} color="white" />
            </TouchableOpacity>

            <View style={styles.langPill}>
              <View style={[styles.langBtn, styles.langBtnActive]}>
                <Text style={styles.langTextActive}>EN</Text>
              </View>
              <TouchableOpacity style={styles.langBtn}>
                <Text style={styles.langTextInactive}>KR</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>

          {/* Hero Content */}
          <View style={[styles.heroContent, { paddingBottom: 40 }]}>
             <BlurView intensity={30} tint="light" style={styles.glassCard}>
                <Text style={styles.heroTitle}>Welcome to Girugi</Text>
                <Text style={styles.heroSubtitle}>Your trusted companion for settling in Korea</Text>
             </BlurView>
          </View>
        </View>

        {/* 2) Main Content */}
        <View style={styles.mainContent}>
          
          {/* Headline */}
          <View style={styles.headlineSection}>
            <Text style={styles.sectionTitle}>Settle in Korea with confidence.</Text>
            <Text style={styles.sectionBody}>Everything you need to make Korea feel like home. From essential guides to local experiences, we're here to help you every step of the way.</Text>
          </View>

          {/* Features Grid */}
          <View style={styles.featuresGrid}>
            <FeatureCard 
              icon="book-open" 
              color="blue" 
              title="Guides" 
              desc="Step-by-step resources for visa, housing & more" 
            />
            <FeatureCard 
              icon="utensils" 
              color="purple" 
              title="Food" 
              desc="Discover local cuisine & expat-friendly spots" 
            />
            <FeatureCard 
              icon="calendar-days" 
              color="amber" 
              title="Events" 
              desc="Cultural activities & networking opportunities" 
            />
            <FeatureCard 
              icon="users" 
              color="emerald" 
              title="Community" 
              desc="Connect with fellow expats across Korea" 
            />
          </View>

          {/* Benefits Section */}
          <View style={styles.benefitsSection}>
            <Text style={styles.subHeader}>Why Girugi?</Text>
            <View style={styles.benefitRow}>
              <View style={[styles.iconBoxSm, { backgroundColor: '#3b82f6' }]}>
                <FontAwesome6 name="shield-halved" size={14} color="white" />
              </View>
              <View style={{flex: 1}}>
                <Text style={styles.benefitTitle}>Trusted Information</Text>
                <Text style={styles.benefitDesc}>Verified guides and resources curated by expats who've been there</Text>
              </View>
            </View>
            <View style={styles.benefitRow}>
              <View style={[styles.iconBoxSm, { backgroundColor: '#a855f7' }]}>
                <FontAwesome6 name="language" size={14} color="white" />
              </View>
              <View style={{flex: 1}}>
                <Text style={styles.benefitTitle}>Bilingual Support</Text>
                <Text style={styles.benefitDesc}>Navigate Korea with confidence in English and Korean</Text>
              </View>
            </View>
            <View style={styles.benefitRow}>
              <View style={[styles.iconBoxSm, { backgroundColor: '#10b981' }]}>
                <FontAwesome6 name="heart" size={14} color="white" />
              </View>
              <View style={{flex: 1}}>
                <Text style={styles.benefitTitle}>Community First</Text>
                <Text style={styles.benefitDesc}>Built by expats, for expats—real experiences, real support</Text>
              </View>
            </View>
          </View>

          {/* Testimonials */}
          <View style={styles.sectionSpacer}>
            <Text style={styles.subHeader}>What Expats Say</Text>
            <TestimonialCard 
              name="Sarah M." 
              role="Teacher in Seoul" 
              quote="Girugi made my transition to Seoul so much easier. The housing guide alone saved me weeks of stress!"
              avatar="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg"
            />
            <TestimonialCard 
              name="Marcus J." 
              role="Software Engineer in Busan" 
              quote="The community events helped me make friends quickly. I felt at home within my first month!"
              avatar="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg"
            />
          </View>

          {/* Stats */}
          <View style={styles.statsGrid}>
             <StatCard color="#3b82f6" value="15K+" label="Active Users" />
             <StatCard color="#a855f7" value="500+" label="Guides" />
             <StatCard color="#10b981" value="98%" label="Satisfaction" />
          </View>

          {/* Everything You Need */}
          <View style={styles.sectionSpacer}>
             <Text style={styles.subHeader}>Everything You Need</Text>
             <DetailedFeatureRow icon="file-lines" color="blue" title="Visa & Legal Support" desc="Navigate visa applications, ARC registration, and legal requirements with ease" />
             <DetailedFeatureRow icon="house" color="purple" title="Housing Solutions" desc="Find the perfect place with our comprehensive housing guides and neighborhood reviews" />
             <DetailedFeatureRow icon="won-sign" color="emerald" title="Banking & Finance" desc="Open bank accounts, understand tax obligations, and manage your finances" />
             <DetailedFeatureRow icon="graduation-cap" color="amber" title="Language Learning" desc="Access Korean language resources and connect with language exchange partners" />
          </View>

          {/* Trust Badges */}
          <LinearGradient colors={['#f0f4f8', '#eff6ff']} style={styles.trustSection}>
             <Text style={[styles.subHeader, { textAlign: 'center' }]}>Trusted & Secure</Text>
             <View style={styles.trustGrid}>
                <TrustItem icon="lock" color="blue" label="Bank-Level Security" />
                <TrustItem icon="user-shield" color="purple" label="Privacy Protected" />
                <TrustItem icon="certificate" color="emerald" label="Verified Content" />
                <TrustItem icon="headset" color="amber" label="24/7 Support" />
             </View>
          </LinearGradient>

          {/* Popular Resources */}
          <View style={styles.sectionSpacer}>
             <Text style={styles.subHeader}>Popular Resources</Text>
             <ResourceLink icon="map-location-dot" color="blue" label="Seoul Neighborhood Guide" />
             <ResourceLink icon="train-subway" color="purple" label="Transportation Guide" />
             <ResourceLink icon="hospital" color="emerald" label="Healthcare System" />
             <ResourceLink icon="mobile-screen-button" color="amber" label="Phone & Internet Setup" />
          </View>

          {/* Community Preview */}
          <LinearGradient colors={['#a855f7', '#2563eb']} start={{x:0, y:0}} end={{x:1, y:1}} style={styles.communityCard}>
             <View style={styles.avatarStack}>
                 {/* Mocks */}
                 <Image source={{uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg"}} style={styles.avatarSm} />
                 <Image source={{uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg"}} style={[styles.avatarSm, {marginLeft: -10}]} />
                 <Image source={{uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg"}} style={[styles.avatarSm, {marginLeft: -10}]} />
                 <Image source={{uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg"}} style={[styles.avatarSm, {marginLeft: -10}]} />
                 <View style={[styles.avatarSm, {marginLeft: -10, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center'}]}>
                     <Text style={{color: '#a855f7', fontSize: 10, fontWeight: 'bold'}}>+5K</Text>
                 </View>
             </View>
             <Text style={styles.communityTitle}>Join Our Community</Text>
             <Text style={styles.communityDesc}>Connect with thousands of expats, share experiences, and get real-time advice from people who understand your journey.</Text>
             
             <View style={styles.discussionCard}>
                 <View style={{flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4}}>
                     <FontAwesome6 name="comment-dots" size={16} color="white" />
                     <View>
                         <Text style={{color: 'white', fontWeight: '600', fontSize: 14}}>Latest Discussion</Text>
                         <Text style={{color: 'rgba(255,255,255,0.8)', fontSize: 12}}>Best neighborhoods for families</Text>
                     </View>
                 </View>
                 <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 8}}>
                     <Text style={{color: 'rgba(255,255,255,0.8)', fontSize: 12}}>32 replies</Text>
                     <Text style={{color: 'rgba(255,255,255,0.8)', fontSize: 12}}>2 hours ago</Text>
                 </View>
             </View>
          </LinearGradient>

          {/* Coming Soon */}
          <View style={styles.sectionSpacer}>
              <Text style={styles.subHeader}>More Features Coming Soon</Text>
              <ComingSoonRow icon="bell" color="blue" title="Smart Notifications" desc="Get timely reminders for visa renewals and important deadlines" />
              <ComingSoonRow icon="robot" color="purple" title="AI Assistant" desc="Get instant answers to your Korea-related questions" />
              <ComingSoonRow icon="location-dot" color="emerald" title="Location Services" desc="Find nearby expat-friendly services and venues" />
          </View>

          {/* CTA Section */}
          <View style={styles.ctaSection}>
              <TouchableOpacity style={styles.btnPrimary} onPress={handleCreateAccount}>
                  <Text style={styles.btnPrimaryText}>Create account</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.btnSecondary} onPress={handleLogin}>
                  <Text style={styles.btnSecondaryText}>Log in</Text>
              </TouchableOpacity>

              <TouchableOpacity style={{alignSelf: 'center', marginVertical: 12}}>
                  <Text style={{color: tokens.color.brand.blue, fontWeight: '600'}}>Forgot password?</Text>
              </TouchableOpacity>

              <View style={styles.legalRow}>
                   <Text style={{color: 'rgba(3,34,81,0.5)', fontSize: 12}}>By continuing, you agree to our </Text>
                   <View style={{flexDirection: 'row', alignItems: 'center'}}>
                       <Text style={{color: tokens.color.brand.blue, fontWeight: '600', fontSize: 12}}>Terms of Service</Text>
                       <Text style={{color: 'rgba(3,34,81,0.3)', marginHorizontal: 4}}>•</Text>
                       <Text style={{color: tokens.color.brand.blue, fontWeight: '600', fontSize: 12}}>Privacy Policy</Text>
                   </View>
              </View>
          </View>

        </View>

        {/* Footer */}
        <View style={styles.footer}>
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 16}}>
                <View style={{width: 32, height: 32, backgroundColor: '#2563eb', borderRadius: 8, alignItems: 'center', justifyContent: 'center'}}>
                    <FontAwesome6 name="plane-departure" size={14} color="white" />
                </View>
                <Text style={{color: 'white', fontSize: 18, fontWeight: 'bold'}}>Girugi</Text>
            </View>
            <Text style={{color: 'rgba(255,255,255,0.6)', textAlign: 'center', fontSize: 12, marginBottom: 24}}>Making Korea feel like home for expats worldwide</Text>
            
            <View style={{flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 24}}>
                <SocialIcon name="instagram" />
                <SocialIcon name="facebook" />
                <SocialIcon name="twitter" />
                <SocialIcon name="youtube" />
            </View>

            <View style={styles.footerLinksGrid}>
                <FooterLink title="About Us" />
                <FooterLink title="Contact" />
                <FooterLink title="Help Center" />
                <FooterLink title="Careers" />
                <FooterLink title="Blog" />
                <FooterLink title="Press" />
            </View>

            <View style={{borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)', paddingTop: 24}}>
                 <Text style={{color: 'rgba(255,255,255,0.4)', textAlign: 'center', fontSize: 12}}>© 2024 Girugi. All rights reserved.</Text>
            </View>
        </View>

      </ScrollView>
    </View>
  );
};

// Helper Components
const FeatureCard = ({icon, color, title, desc}: any) => {
    const bgColors: any = {
        blue: ['#eff6ff', '#dbeafe'],
        purple: ['#f3e8ff', '#e9d5ff'],
        amber: ['#fffbeb', '#fef3c7'],
        emerald: ['#ecfdf5', '#d1fae5']
    };
    const iconColors: any = {
        blue: '#3b82f6',
        purple: '#a855f7',
        amber: '#f59e0b',
        emerald: '#10b981'
    };

    return (
        <LinearGradient colors={bgColors[color]} style={styles.featureCard}>
            <View style={[styles.iconBox, { backgroundColor: iconColors[color] }]}>
                <FontAwesome6 name={icon} size={20} color="white" />
            </View>
            <Text style={styles.featureTitle}>{title}</Text>
            <Text style={styles.featureDesc}>{desc}</Text>
        </LinearGradient>
    );
};

const TestimonialCard = ({name, role, quote, avatar}: any) => (
    <View style={styles.testimonialCard}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12}}>
            <Image source={{uri: avatar}} style={{width: 40, height: 40, borderRadius: 20}} />
            <View>
                <Text style={{fontWeight: '600', color: tokens.color.brand.navy}}>{name}</Text>
                <Text style={{fontSize: 12, color: 'rgba(3,34,81,0.5)'}}>{role}</Text>
            </View>
        </View>
        <Text style={{fontSize: 14, color: 'rgba(3,34,81,0.7)', lineHeight: 20, marginBottom: 8}}>"{quote}"</Text>
        <View style={{flexDirection: 'row', gap: 4}}>
            {[1,2,3,4,5].map(i => <FontAwesome key={i} name="star" size={12} color="#fbbf24" />)}
        </View>
    </View>
);

const StatCard = ({color, value, label}: any) => (
    <View style={[styles.statCard, {backgroundColor: color}]}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);

const DetailedFeatureRow = ({icon, color, title, desc}: any) => {
    const bgColors: any = {
        blue: '#dbeafe',
        purple: '#e9d5ff',
        emerald: '#d1fae5',
        amber: '#fef3c7'
    };
    const iconColors: any = {
        blue: '#2563eb',
        purple: '#9333ea',
        emerald: '#059669',
        amber: '#d97706'
    };
    return (
        <View style={styles.detailedRow}>
            <View style={[styles.iconBoxMd, {backgroundColor: bgColors[color]}]}>
                <FontAwesome6 name={icon} size={18} color={iconColors[color]} />
            </View>
            <View style={{flex: 1}}>
                <Text style={styles.detailTitle}>{title}</Text>
                <Text style={styles.detailDesc}>{desc}</Text>
            </View>
        </View>
    );
};

const TrustItem = ({icon, color, label}: any) => {
    const colors: any = {
        blue: '#2563eb',
        purple: '#9333ea',
        emerald: '#059669',
        amber: '#d97706'
    };
    return (
        <View style={{alignItems: 'center'}}>
            <View style={styles.trustIcon}>
                <FontAwesome6 name={icon} size={18} color={colors[color]} />
            </View>
            <Text style={styles.trustLabel}>{label}</Text>
        </View>
    );
};

const ResourceLink = ({icon, color, label}: any) => {
    const colors: any = {
        blue: '#2563eb',
        purple: '#9333ea',
        emerald: '#059669',
        amber: '#d97706'
    };
    return (
        <TouchableOpacity style={styles.resourceRow}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 12}}>
                <FontAwesome6 name={icon} size={18} color={colors[color]} />
                <Text style={{fontWeight: '500', color: tokens.color.brand.navy}}>{label}</Text>
            </View>
            <FontAwesome6 name="chevron-right" size={12} color="rgba(3,34,81,0.3)" />
        </TouchableOpacity>
    );
};

const ComingSoonRow = ({icon, color, title, desc}: any) => {
    const bgColors: any = {
        blue: ['#eff6ff', '#f3e8ff'], // blue to purple tint
        purple: ['#f3e8ff', '#fce7f3'], // purple to pink
        emerald: ['#ecfdf5', '#ccfbf1'] // emerald to teal
    };
    const iconColors: any = {
        blue: '#3b82f6',
        purple: '#a855f7',
        emerald: '#10b981'
    };
    return (
        <LinearGradient colors={bgColors[color]} start={{x:0, y:0}} end={{x:1, y:0}} style={styles.comingSoonRow}>
            <View style={[styles.iconBoxSm, {backgroundColor: iconColors[color]}]}>
                <FontAwesome6 name={icon} size={14} color="white" />
            </View>
            <View>
                <Text style={{fontWeight: '600', color: tokens.color.brand.navy, fontSize: 14}}>{title}</Text>
                <Text style={{fontSize: 12, color: 'rgba(3,34,81,0.6)'}}>{desc}</Text>
            </View>
        </LinearGradient>
    );
};

const SocialIcon = ({name}: any) => (
    <TouchableOpacity style={styles.socialBtn}>
        <FontAwesome name={name} size={16} color="white" />
    </TouchableOpacity>
);

const FooterLink = ({title}: any) => (
    <TouchableOpacity>
        <Text style={{color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 8}}>{title}</Text>
    </TouchableOpacity>
);


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroHeader: {
    height: 480,
    position: 'relative',
    overflow: 'hidden',
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
    marginTop: 10,
  },
  glassIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  langPill: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    padding: 4,
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  langBtn: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  langBtnActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  langTextActive: {
    color: 'white',
    fontWeight: '600',
    fontSize: 12,
  },
  langTextInactive: {
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
    fontSize: 12,
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
  },
  glassCard: {
    borderRadius: 24,
    padding: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: 'white',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 24,
  },
  mainContent: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  headlineSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: tokens.color.brand.navy,
    marginBottom: 12,
  },
  sectionBody: {
    fontSize: 16,
    color: 'rgba(3,34,81,0.7)',
    lineHeight: 24,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 40,
  },
  featureCard: {
    width: (width - 48 - 16) / 2, // 2 columns
    padding: 20,
    borderRadius: 20,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: tokens.color.brand.navy,
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 12,
    color: 'rgba(3,34,81,0.6)',
    lineHeight: 16,
  },
  benefitsSection: {
    backgroundColor: '#f0f4f8',
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
  },
  subHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: tokens.color.brand.navy,
    marginBottom: 16,
  },
  benefitRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  iconBoxSm: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: tokens.color.brand.navy,
    marginBottom: 2,
  },
  benefitDesc: {
    fontSize: 12,
    color: 'rgba(3,34,81,0.6)',
  },
  sectionSpacer: {
    marginBottom: 32,
  },
  testimonialCard: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d9e2ec',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
  },
  detailedRow: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d9e2ec',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    gap: 16,
  },
  iconBoxMd: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: tokens.color.brand.navy,
    marginBottom: 2,
  },
  detailDesc: {
    fontSize: 12,
    color: 'rgba(3,34,81,0.6)',
    lineHeight: 16,
  },
  trustSection: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
  },
  trustGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
  },
  trustIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'white',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  trustLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: tokens.color.brand.navy,
    width: 80,
    textAlign: 'center',
  },
  resourceRow: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d9e2ec',
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  communityCard: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
  },
  avatarStack: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  avatarSm: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'white',
  },
  communityTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 8,
  },
  communityDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 16,
    lineHeight: 20,
  },
  discussionCard: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    padding: 16,
  },
  comingSoonRow: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  ctaSection: {
    paddingBottom: 32,
  },
  btnPrimary: {
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  btnPrimaryText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  btnSecondary: {
    backgroundColor: 'white',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: tokens.color.brand.navy,
  },
  btnSecondaryText: {
    color: tokens.color.brand.navy,
    fontSize: 16,
    fontWeight: '600',
  },
  legalRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#d9e2ec',
  },
  footer: {
    backgroundColor: tokens.color.brand.navy,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  socialBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerLinksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'center',
    marginBottom: 24,
  },
});
