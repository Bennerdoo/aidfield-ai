import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { theme } from '../theme';

export default function ConnectivityBadge() {
  const { state } = useAppContext();
  const { isOnline, isAIReady } = state.connectivity;

  let bgColor = theme.colors.textSecondary;
  let text = 'OFFLINE';
  let dotColor = '#FFEB3B';

  if (isAIReady) {
    bgColor = theme.colors.success;
    text = 'AI READY';
    dotColor = '#FFFFFF';
  } else if (isOnline) {
    bgColor = theme.colors.aiPurple;
    text = 'ONLINE';
    dotColor = '#FFFFFF';
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: theme.typography.bold,
  }
});
