import { Stack } from 'expo-router';

export default function PostAuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        contentStyle: { backgroundColor: '#0B111E' },
      }}
    />
  );
}
