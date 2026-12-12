import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

/** Erinnerungen gibt es nur in der Handy-App, nicht im Browser. */
export const REMINDER_SUPPORTED = Platform.OS !== 'web';

export const REMINDER_KEY = 'reminder_time';
/** Wählbare Uhrzeiten für die tägliche Erinnerung */
export const REMINDER_TIMES = ['08:00', '12:00', '18:00', '20:00'] as const;

const CHANNEL = 'tagesziel';

/**
 * Tägliche Erinnerung setzen (ersetzt eine frühere). Gibt false zurück, wenn der Nutzer
 * Benachrichtigungen nicht erlaubt.
 */
export async function scheduleDailyReminder(time: string, goal: number): Promise<boolean> {
  if (!REMINDER_SUPPORTED) return false;
  const perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Tagesziel',
      importance: AndroidImportance.DEFAULT,
    });
  }
  await Notifications.cancelAllScheduledNotificationsAsync();
  const [hour, minute] = time.split(':').map(Number);
  await Notifications.scheduleNotificationAsync({
    content: { title: '日本語 – Zeit zum Üben', body: `Dein Tagesziel: ${goal} Antworten. Schon ein paar Minuten helfen!` },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: CHANNEL },
  });
  return true;
}

export async function cancelReminder(): Promise<void> {
  if (!REMINDER_SUPPORTED) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
}
