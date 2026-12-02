import { selectionAsync } from 'expo-haptics';

export function tapFeedback() {
  void selectionAsync().catch(() => undefined);
}
