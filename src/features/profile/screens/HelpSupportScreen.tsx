/**
 * DigitGold - Help & Support Screen
 * Features FAQs, direct contact channels (Phone, WhatsApp, Email),
 * and query submission form.
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { Icon } from '../../../components/Icon';
import type { HelpSupportScreenProps, ProfileFaqItem } from '../../../types/features/profile';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

export type { HelpSupportScreenProps } from '../../../types/features/profile';

const FAQ_LIST: ProfileFaqItem[] = [
  {
    id: 'faq-1',
    category: 'buying',
    question: 'Is the digital gold real and physical?',
    answer:
      'Yes, 100%. Every gram of digital gold you purchase is backed 1:1 by real, physical 24K 999.9 pure gold bars certified by BIS hallmarks and stored in secure, insured vaults.',
  },
  {
    id: 'faq-2',
    category: 'vault',
    question: 'How do I take physical delivery of my gold?',
    answer:
      'You can request physical doorstep delivery at any time from your vault. Select your preferred minted gold coin or bullion bar (0.5g to 100g) and receive fully insured tamper-proof delivery to your address.',
  },
  {
    id: 'faq-3',
    category: 'schemes',
    question: 'Can I cancel or pause my Gold Scheme or SIP?',
    answer:
      'Yes. DigitGold gives you complete flexibility. You can pause, skip, or close your scheme at any time. Accumulated gold stays 100% safe in your vault with zero penalties.',
  },
  {
    id: 'faq-4',
    category: 'buying',
    question: 'Can I sell my gold anytime?',
    answer:
      'Yes! Instant 24/7 liquidation is available at live market rates. When you click Sell Gold, funds are transferred directly into your verified bank account within seconds.',
  },
  {
    id: 'faq-5',
    category: 'vault',
    question: 'Are there any locker or vault storage fees?',
    answer:
      'Zero storage fees. DigitGold provides completely free custody and comprehensive transit insurance in partner vaults (Brinks & Sequel) for the first 5 years.',
  },
  {
    id: 'faq-6',
    category: 'kyc',
    question: 'Why is KYC required?',
    answer:
      'Under Prevention of Money Laundering Act (PMLA) regulations and RBI guidelines for digital gold transactions, KYC ensures safe asset ownership and fraud prevention.',
  },
];

export const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'buying' | 'schemes' | 'vault' | 'kyc'>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');
  const [querySubject, setQuerySubject] = useState('');
  const [queryMessage, setQueryMessage] = useState('');
  const [querySent, setQuerySent] = useState(false);

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'all') return FAQ_LIST;
    return FAQ_LIST.filter((f) => f.category === selectedCategory);
  }, [selectedCategory]);

  const handleSendQuery = () => {
    if (!queryMessage.trim()) {
      return;
    }
    setQuerySent(true);
    setQuerySubject('');
    setQueryMessage('');
    setTimeout(() => {
      setQuerySent(false);
    }, 4000);
  };

  return (
    <View style={styles.rootContainer}>
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />

        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onBack}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Icon name="back" size={moderateScale(20)} color="#35101F" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Help & Support</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          scrollEventThrottle={16}
          canCancelContentTouches={true}
          bounces={true}
          overScrollMode="always"
        >
          {/* Quick Contact Cards */}
          <Text style={styles.sectionHeading}>Contact Us</Text>
          <View style={styles.contactRow}>
            {/* Phone Support */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => Alert.alert('Customer Care', 'Calling toll-free 1800-890-GOLD (9 AM - 9 PM IST)')}
              style={styles.contactCard}
            >
              <View style={[styles.contactIconWrap, { backgroundColor: '#FEF3C7' }]}>
                <Icon name="sparkle" size={moderateScale(18)} color="#B45309" />
              </View>
              <Text style={styles.contactTitle}>Call Us</Text>
              <Text style={styles.contactSub}>1800-890-GOLD</Text>
            </TouchableOpacity>

            {/* WhatsApp Advisor */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => Alert.alert('WhatsApp Chat', 'Opening WhatsApp gold concierge chat...')}
              style={styles.contactCard}
            >
              <View style={[styles.contactIconWrap, { backgroundColor: '#ECFDF5' }]}>
                <Icon name="check" size={moderateScale(18)} color="#059669" />
              </View>
              <Text style={styles.contactTitle}>WhatsApp</Text>
              <Text style={styles.contactSub}>Instant Chat</Text>
            </TouchableOpacity>

            {/* Email Support */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => Alert.alert('Email Support', 'Email us at support@digitgold.com')}
              style={styles.contactCard}
            >
              <View style={[styles.contactIconWrap, { backgroundColor: '#EFF6FF' }]}>
                <Icon name="document" size={moderateScale(18)} color="#2563EB" />
              </View>
              <Text style={styles.contactTitle}>Email</Text>
              <Text style={styles.contactSub}>support@digitgold</Text>
            </TouchableOpacity>
          </View>

          {/* FAQs Section */}
          <Text style={styles.sectionHeading}>Frequently Asked Questions</Text>

          {/* Category Filter Pills */}
          <ScrollView
            horizontal
            nestedScrollEnabled={true}
            keyboardShouldPersistTaps="handled"
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.faqCategoryScroll}
          >
            {[
              { id: 'all', label: 'All' },
              { id: 'buying', label: 'Buying Gold' },
              { id: 'schemes', label: 'Schemes & SIP' },
              { id: 'vault', label: 'Vault & Delivery' },
              { id: 'kyc', label: 'KYC & Safety' },
            ].map((cat) => (
              <TouchableOpacity
                key={cat.id}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(cat.id as any)}
                style={[
                  styles.faqCategoryPill,
                  selectedCategory === cat.id && styles.faqCategoryPillActive,
                ]}
              >
                <Text
                  style={[
                    styles.faqCategoryPillText,
                    selectedCategory === cat.id && styles.faqCategoryPillTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Accordion FAQ List */}
          <View style={styles.faqListContainer}>
            {filteredFaqs.map((faq) => {
              const isOpen = expandedFaqId === faq.id;
              return (
                <View key={faq.id} style={styles.faqCard}>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => setExpandedFaqId(isOpen ? null : faq.id)}
                    style={styles.faqQuestionRow}
                  >
                    <Text style={styles.faqQuestionText}>{faq.question}</Text>
                    <Icon
                      name={isOpen ? 'chevronUp' : 'chevronDown'}
                      size={moderateScale(16)}
                      color="#64748B"
                    />
                  </TouchableOpacity>

                  {isOpen && (
                    <View style={styles.faqAnswerContainer}>
                      <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>

          {/* Send Us a Message Form */}
          <Text style={styles.sectionHeading}>Send Us a Message</Text>
          <View style={styles.messageFormCard}>
            {querySent && (
              <View style={styles.querySuccessBanner}>
                <Icon name="check" size={moderateScale(14)} color="#059669" />
                <Text style={styles.querySuccessText}>
                  Your message was sent! Our team will reply within 2 hours.
                </Text>
              </View>
            )}

            <Text style={styles.formFieldLabel}>Subject</Text>
            <View style={styles.textInputBox}>
              <TextInput
                value={querySubject}
                onChangeText={setQuerySubject}
                placeholder="e.g. Question about my Gold SIP"
                placeholderTextColor="#94A3B8"
                style={styles.textInput}
              />
            </View>

            <Text style={styles.formFieldLabel}>Message</Text>
            <View style={[styles.textInputBox, styles.messageInputBox]}>
              <TextInput
                value={queryMessage}
                onChangeText={setQueryMessage}
                placeholder="Type your question or issue here..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={4}
                style={[styles.textInput, styles.multilineInput]}
              />
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleSendQuery}
              style={styles.submitQueryButton}
            >
              <Text style={styles.submitQueryButtonText}>Submit Query</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: '#FDFBF7',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(12),
  },
  backButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: '#F1E9DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: responsiveFontSize(18),
    fontWeight: '800',
    color: '#35101F',
  },
  headerPlaceholder: {
    width: moderateScale(38),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(100),
  },
  sectionHeading: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#35101F',
    marginTop: moderateScale(14),
    marginBottom: moderateScale(10),
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: moderateScale(8),
    marginBottom: moderateScale(10),
  },
  contactCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(16),
    paddingVertical: moderateScale(14),
    paddingHorizontal: moderateScale(8),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  contactIconWrap: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(8),
  },
  contactTitle: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: moderateScale(2),
  },
  contactSub: {
    fontSize: responsiveFontSize(10),
    color: '#64748B',
    fontWeight: '500',
    textAlign: 'center',
  },
  faqCategoryScroll: {
    flexDirection: 'row',
    gap: moderateScale(8),
    paddingBottom: moderateScale(12),
  },
  faqCategoryPill: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(6),
    borderRadius: moderateScale(16),
    backgroundColor: '#F3EDE2',
  },
  faqCategoryPillActive: {
    backgroundColor: '#4A0E25',
  },
  faqCategoryPillText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '700',
    color: '#64748B',
  },
  faqCategoryPillTextActive: {
    color: '#FFFFFF',
  },
  faqListContainer: {
    gap: moderateScale(8),
    marginBottom: moderateScale(12),
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    overflow: 'hidden',
  },
  faqQuestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: moderateScale(14),
  },
  faqQuestionText: {
    flex: 1,
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#1E293B',
    paddingRight: moderateScale(8),
  },
  faqAnswerContainer: {
    paddingHorizontal: moderateScale(14),
    paddingBottom: moderateScale(14),
    borderTopWidth: 1,
    borderTopColor: '#F8FAFC',
  },
  faqAnswerText: {
    fontSize: responsiveFontSize(12),
    color: '#64748B',
    lineHeight: 18,
    marginTop: moderateScale(8),
  },
  messageFormCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(18),
    padding: moderateScale(16),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: moderateScale(20),
  },
  formFieldLabel: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#334155',
    marginBottom: moderateScale(6),
  },
  textInputBox: {
    backgroundColor: '#FAF7F2',
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#EFEAE0',
    paddingHorizontal: moderateScale(12),
    height: moderateScale(46),
    justifyContent: 'center',
    marginBottom: moderateScale(12),
  },
  messageInputBox: {
    height: moderateScale(90),
    paddingVertical: moderateScale(8),
  },
  textInput: {
    fontSize: responsiveFontSize(13),
    color: '#1E293B',
    padding: 0,
  },
  multilineInput: {
    textAlignVertical: 'top',
    height: '100%',
  },
  submitQueryButton: {
    backgroundColor: '#4A0E25',
    borderRadius: moderateScale(23),
    height: moderateScale(46),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateScale(4),
  },
  submitQueryButtonText: {
    fontSize: responsiveFontSize(14),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  querySuccessBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    backgroundColor: '#ECFDF5',
    padding: moderateScale(10),
    borderRadius: moderateScale(10),
    marginBottom: moderateScale(12),
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  querySuccessText: {
    flex: 1,
    fontSize: responsiveFontSize(11.5),
    color: '#065F46',
    fontWeight: '600',
  },
});
