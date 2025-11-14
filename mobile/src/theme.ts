import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1A73E8',
    primaryContainer: '#E8F1FD',
    secondary: '#00897B',
    secondaryContainer: '#E0F2F1',
    background: '#F5F8FA',
    surface: '#FFFFFF',
    error: '#E53935',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onBackground: '#0A2E5D',
    onSurface: '#0A2E5D',
  },
  roundness: 18,
};
