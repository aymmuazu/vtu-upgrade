import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';

import {
  Wifi,
  Phone,
  Zap,
  UserCheck,
  ShieldCheck,
  Tv,
  Repeat,
  GraduationCap,
} from 'lucide-react-native';

interface Action {
  label: string;
  icon: React.ReactNode;
  bg: string;
  onPress: () => void;
}

interface QuickActionsProps {
  onBuyData: () => void;
  onBuyAirtime: () => void;
  onBuyNIN: () => void;

  onElectricity?: () => void;
  onCableTV?: () => void;
  onBVN?: () => void;
  onAirtime2Cash?: () => void;
  onExamPins?: () => void;
}

export function QuickActions({
  onBuyData,
  onBuyAirtime,
  onBuyNIN,
  onElectricity = () => {},
  onCableTV = () => {},
  onBVN = () => {},
  onAirtime2Cash = () => {},
  onExamPins = () => {},
}: QuickActionsProps) {

  const actions: Action[] = [
    {
      label: 'Buy Data',
      icon: <Wifi size={22} color="#0052CC" />,
      bg: '#DEEBFF',
      onPress: onBuyData,
    },

    {
      label: 'Airtime',
      icon: <Phone size={22} color="#36B37E" />,
      bg: '#E3FCEF',
      onPress: onBuyAirtime,
    },

    {
      label: 'Electricity',
      icon: <Zap size={22} color="#FF8B00" />,
      bg: '#FFF0B3',
      onPress: onElectricity,
    },

    {
      label: 'Cable TV',
      icon: <Tv size={22} color="#6554C0" />,
      bg: '#EAE6FF',
      onPress: onCableTV,
    },

    {
      label: 'NIN Slip',
      icon: <UserCheck size={22} color="#BF2600" />,
      bg: '#FFEBE6',
      onPress: onBuyNIN,
    },

    {
      label: 'BVN',
      icon: <ShieldCheck size={22} color="#00875A" />,
      bg: '#D2F1E4',
      onPress: onBVN,
    },

    {
      label: 'Airtime2Cash',
      icon: <Repeat size={22} color="#00B8D9" />,
      bg: '#E6FCFF',
      onPress: onAirtime2Cash,
    },

    {
      label: 'Exam Pins',
      icon: <GraduationCap size={22} color="#5243AA" />,
      bg: '#EAE6FF',
      onPress: onExamPins,
    },
  ];

  const shadow = Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
    },

    android: {
      elevation: 2,
    },
  });

  return (
    <View className="flex-row flex-wrap justify-between px-1">
      {actions.map((action, i) => (
        <TouchableOpacity
          key={i}
          activeOpacity={0.8}
          onPress={action.onPress}
          className="items-center mb-5"
          style={{
            width: '25%',
          }}
        >
          <View
            className="w-14 h-14 rounded-2xl items-center justify-center"
            style={[
              {
                backgroundColor: action.bg,
              },
              shadow,
            ]}
          >
            {action.icon}
          </View>

          <Text
            numberOfLines={1}
            className="text-[10px] text-center mt-2 text-muted-foreground"
            style={{
              fontFamily: 'Inter-Medium',
              maxWidth: 70,
            }}
          >
            {action.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}