import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Eye, EyeOff, RefreshCw } from 'lucide-react-native';
import { Colors } from '@/constants/colors';

interface BalanceCardProps {
  balance: number;
  currency: string;
  userName: string;
  onRefresh: () => void;
  onFund?: () => void;
  refreshing?: boolean;
}

export function BalanceCard({
  balance,
  userName,
  onRefresh,
}: BalanceCardProps) {
  const [hidden, setHidden] = useState(false);

  const formatted = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
  }).format(balance);

  return (
    <LinearGradient
      colors={[Colors.primaryDark, Colors.primary, '#1A6FFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="rounded-3xl p-5 overflow-hidden relative min-h-[180px]"
    >
      {/* Top Row */}
      <View className="flex-row justify-between items-start">
        <View>
          <Text
            className="text-sm text-white/70"
            style={{ fontFamily: 'Inter-Regular' }}
          >
            Good day,
          </Text>
          <Text
            className="text-lg text-white max-w-[200px]"
            style={{ fontFamily: 'Inter-Bold' }}
            numberOfLines={1}
          >
            {userName || 'User'}
          </Text>
        </View>

        <TouchableOpacity
          onPress={onRefresh}
          className="w-9 h-9 rounded-full bg-white/15 items-center justify-center"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <RefreshCw size={18} color="rgba(255,255,255,0.8)" />
        </TouchableOpacity>
      </View>

      {/* Balance Section */}
      <View className="mt-5">
        <Text
          className="text-sm text-white/70 mb-1"
          style={{ fontFamily: 'Inter-Regular' }}
        >
          Wallet Balance
        </Text>
        <View className="flex-row items-center gap-2">
          <Text
            className="text-3xl text-white"
            style={{ fontFamily: 'Inter-Bold' }}
          >
            {hidden ? '₦ ••••••' : formatted}
          </Text>
          <TouchableOpacity
            onPress={() => setHidden((v) => !v)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            {hidden ? (
              <EyeOff size={20} color="rgba(255,255,255,0.8)" />
            ) : (
              <Eye size={20} color="rgba(255,255,255,0.8)" />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Decorative circles */}
      <View className="absolute w-[120px] h-[120px] rounded-full bg-white/5 -right-8 -top-8" />
      <View className="absolute w-20 h-20 rounded-full bg-white/5 right-[60px] -bottom-5" />
    </LinearGradient>
  );
}
