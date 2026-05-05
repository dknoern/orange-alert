import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Animated,
  Platform,
  SafeAreaView,
} from 'react-native';

// January 20, 2029 12:00 PM EST = 17:00:00 UTC
const TARGET = new Date('2029-01-20T17:00:00.000Z');

const ORANGE = '#FF6B00';
const ORANGE_BRIGHT = '#FF9500';
const DARK_BG = '#060300';
const BOX_BG = 'rgba(255, 107, 0, 0.08)';
const BOX_BORDER = 'rgba(255, 107, 0, 0.3)';
const MONO = Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' });

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = TARGET.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

function UnitBlock({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.unitBlock}>
      <View style={styles.unitBox}>
        <Text style={styles.unitDigits}>{pad(value)}</Text>
      </View>
      <Text style={styles.unitLabel}>{label}</Text>
    </View>
  );
}

export default function CountdownScreen() {
  const [time, setTime] = useState<TimeLeft>(getTimeLeft());
  const blinkAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnim, { toValue: 0.15, duration: 500, useNativeDriver: true }),
        Animated.timing(blinkAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [blinkAnim]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={DARK_BG} />
      <View style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.alertDots}>● ● ●</Text>
          <Text style={styles.title}>ORANGE{'\n'}ALERT</Text>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>End of Term Countdown</Text>
        </View>

        <View style={styles.daysContainer}>
          <View style={styles.daysBox}>
            <Text style={styles.daysDigits} adjustsFontSizeToFit numberOfLines={1}>
              {time.days}
            </Text>
          </View>
          <Text style={styles.daysLabel}>DAYS REMAINING</Text>
        </View>

        <View style={styles.hmsRow}>
          <UnitBlock value={time.hours} label="HRS" />
          <Animated.Text style={[styles.colon, { opacity: blinkAnim }]}>:</Animated.Text>
          <UnitBlock value={time.minutes} label="MIN" />
          <Animated.Text style={[styles.colon, { opacity: blinkAnim }]}>:</Animated.Text>
          <UnitBlock value={time.seconds} label="SEC" />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerDate}>January 20, 2029  ·  12:00 PM EST</Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: DARK_BG,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 28,
  },
  header: {
    alignItems: 'center',
    gap: 10,
  },
  alertDots: {
    color: ORANGE,
    fontSize: 10,
    letterSpacing: 6,
    textShadowColor: ORANGE,
    textShadowRadius: 8,
    textShadowOffset: { width: 0, height: 0 },
  },
  title: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 10,
    textAlign: 'center',
    lineHeight: 48,
    textShadowColor: ORANGE,
    textShadowRadius: 28,
    textShadowOffset: { width: 0, height: 0 },
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: ORANGE,
    opacity: 0.6,
    borderRadius: 1,
  },
  subtitle: {
    color: ORANGE,
    fontSize: 12,
    letterSpacing: 4,
    opacity: 0.8,
  },
  daysContainer: {
    alignItems: 'center',
    gap: 10,
  },
  daysBox: {
    backgroundColor: BOX_BG,
    borderWidth: 1,
    borderColor: BOX_BORDER,
    borderRadius: 16,
    paddingHorizontal: 40,
    paddingVertical: 20,
    shadowColor: ORANGE,
    shadowRadius: 28,
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    elevation: 12,
    minWidth: 220,
    alignItems: 'center',
  },
  daysDigits: {
    color: ORANGE_BRIGHT,
    fontSize: 88,
    fontWeight: '700',
    fontFamily: MONO,
    textShadowColor: ORANGE,
    textShadowRadius: 32,
    textShadowOffset: { width: 0, height: 0 },
    minWidth: 160,
    textAlign: 'center',
  },
  daysLabel: {
    color: ORANGE,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 6,
    opacity: 0.85,
  },
  hmsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unitBlock: {
    alignItems: 'center',
    gap: 6,
  },
  unitBox: {
    backgroundColor: BOX_BG,
    borderWidth: 1,
    borderColor: BOX_BORDER,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: ORANGE,
    shadowRadius: 10,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
    minWidth: 72,
    alignItems: 'center',
  },
  unitDigits: {
    color: ORANGE_BRIGHT,
    fontSize: 38,
    fontWeight: '700',
    fontFamily: MONO,
    textShadowColor: ORANGE,
    textShadowRadius: 14,
    textShadowOffset: { width: 0, height: 0 },
  },
  unitLabel: {
    color: ORANGE,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3,
    opacity: 0.8,
  },
  colon: {
    color: ORANGE_BRIGHT,
    fontSize: 38,
    fontWeight: '700',
    textShadowColor: ORANGE,
    textShadowRadius: 14,
    textShadowOffset: { width: 0, height: 0 },
    marginBottom: 20,
  },
  footer: {
    alignItems: 'center',
  },
  footerDate: {
    color: ORANGE,
    fontSize: 12,
    letterSpacing: 2,
    opacity: 0.6,
  },
});
