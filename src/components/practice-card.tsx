import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme, windowStyle } from '@/hooks/use-theme';

type Props = {
  title: string;
  selected: number;
  due: number;
  fresh: number;
  href: Href;
  emptyHint: string;
};

/**
 * Kompakte Übungszeile: links Titel und was heute ansteht, rechts die Zahl der Karten.
 * Die ganze Zeile startet die Übung. Ohne ausgewählte Inhalte steht nur ein kurzer Hinweis da.
 */
export function PracticeCard({ title, selected, due, fresh, href, emptyHint }: Props) {
  const theme = useTheme();
  const todo = due + fresh;
  if (selected === 0) {
    return (
      <View style={[styles.row, windowStyle(theme)]}>
        <View style={styles.text}>
          <ThemedText type="smallBold">{title}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {emptyHint}
          </ThemedText>
        </View>
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}: ${todo > 0 ? `${due} wiederholen, ${fresh} neu` : 'alles erledigt'}. Üben`}
      onPress={() => router.push(href)}
      style={({ pressed }) => [styles.row, windowStyle(theme, todo > 0 ? theme.accentSoft : undefined), { opacity: pressed ? 0.7 : 1 }]}>
      <View style={styles.text}>
        <ThemedText type="smallBold">{title}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {todo > 0 ? `${due} wiederholen · ${fresh} neu` : 'Heute erledigt · Zusatzrunde möglich'}
        </ThemedText>
      </View>
      <View style={[styles.badge, { backgroundColor: todo > 0 ? theme.accent : theme.background, borderColor: todo > 0 ? theme.accent : theme.border }]}>
        <ThemedText type="smallBold" style={{ color: todo > 0 ? theme.onAccent : theme.success }}>
          {todo > 0 ? todo : '✓'}
        </ThemedText>
      </View>
      <ThemedText themeColor="textSecondary">›</ThemedText>
    </Pressable>
  );
}

/** Zeile, die eine Seite öffnet: Titel, Untertitel und optional eine Zahl als Abzeichen. */
export function LinkRow({ title, subtitle, count, href }: { title: string; subtitle: string; count?: number; href: Href }) {
  const theme = useTheme();
  const highlight = !!count && count > 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}: ${subtitle}`}
      onPress={() => router.push(href)}
      style={({ pressed }) => [styles.row, windowStyle(theme, highlight ? theme.accentSoft : undefined), { opacity: pressed ? 0.7 : 1 }]}>
      <View style={styles.text}>
        <ThemedText type="smallBold">{title}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {subtitle}
        </ThemedText>
      </View>
      {count !== undefined ? (
        <View style={[styles.badge, { backgroundColor: highlight ? theme.accent : theme.background, borderColor: highlight ? theme.accent : theme.border }]}>
          <ThemedText type="smallBold" style={{ color: highlight ? theme.onAccent : theme.textSecondary }}>
            {count}
          </ThemedText>
        </View>
      ) : null}
      <ThemedText themeColor="textSecondary">›</ThemedText>
    </Pressable>
  );
}

/** Kleine Abschnittsüberschrift, damit Seiten klar gegliedert sind. */
export function SectionTitle({ children, hint }: { children: string; hint?: string }) {
  const theme = useTheme();
  return (
    <View style={styles.section}>
      <ThemedText type="smallBold" style={[styles.sectionText, { color: theme.accent }]}>
        {children}
      </ThemedText>
      {hint ? (
        <ThemedText type="small" themeColor="textSecondary">
          {hint}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: Spacing.three,
    paddingVertical: Spacing.two + 4,
    paddingHorizontal: Spacing.three,
  },
  text: { flex: 1, gap: 2 },
  badge: {
    minWidth: 36,
    height: 36,
    paddingHorizontal: Spacing.two,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { gap: 2, marginTop: Spacing.two },
  sectionText: { textTransform: 'uppercase', letterSpacing: 1 },
});
