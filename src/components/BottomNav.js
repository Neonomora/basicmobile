import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TABS = [
  { key: 'home', label: 'Beranda', activeIcon: 'home', inactiveIcon: 'home-outline' },
  {
    key: 'rekap',
    label: 'Rekap',
    activeIcon: 'stats-chart',
    inactiveIcon: 'stats-chart-outline',
  },
  { key: 'ktm', label: 'KTM', activeIcon: 'card', inactiveIcon: 'card-outline' },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <View className="flex-row bg-white border-t border-slate-200 py-2">
      {TABS.map((tab) => {
        const active = activeTab === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            className="flex-1 items-center justify-center py-1 gap-0.5"
            onPress={() => onSelectTab(tab.key)}
          >
            <Ionicons
              name={active ? tab.activeIcon : tab.inactiveIcon}
              size={22}
              color={active ? '#4F46E5' : '#64748B'}
            />
            <Text
              className={`text-xs ${
                active ? 'text-indigo-600 font-bold' : 'text-slate-500 font-medium'
              }`}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}