import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Headphones, Home, Package, Wallet } from 'lucide-react-native';
import { COLORS, formatNumber, Language, Screen, TRANSLATIONS } from '@krishi/shared';

type BottomNavProps = {
  activeScreen: Screen;
  lang: Language;
  pendingCount: number;
  onNavigate: (screen: Screen) => void;
};

export function BottomNav({
  activeScreen,
  lang,
  pendingCount,
  onNavigate,
}: BottomNavProps) {
  const t = TRANSLATIONS[lang].nav;

  const navItems: { id: Screen; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'orders', label: t.orders, icon: Package },
    { id: 'money', label: t.money, icon: Wallet },
    { id: 'help', label: t.help, icon: Headphones },
  ];

  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          const showBadge = item.id === 'orders' && pendingCount > 0;

          return (
            <TouchableOpacity
              key={item.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              activeOpacity={0.75}
              style={styles.tab}
              onPress={() => onNavigate(item.id)}
            >
              <View style={[styles.iconPill, isActive && styles.iconPillActive]}>
                <Icon
                  color={isActive ? COLORS.primary : COLORS.textMuted}
                  size={21}
                  strokeWidth={isActive ? 2.4 : 2}
                />
                {showBadge ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{formatNumber(pendingCount)}</Text>
                  </View>
                ) : null}
              </View>
              <Text style={[styles.label, isActive && styles.labelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: Platform.OS === 'ios' ? 18 : 8,
    paddingTop: 8,
    paddingHorizontal: 12,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  iconPill: {
    width: 52,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconPillActive: {
    backgroundColor: COLORS.primarySoft,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  labelActive: {
    color: COLORS.primary,
    fontWeight: '800',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: 6,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.surface,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
});
