import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { palette, spacing, type SpacingToken } from '@/shared/theme';

export type BusinessScreenInset = 'compact' | 'comfortable';

type BusinessScreenProps = {
  children: ReactNode;
  actions?: ReactNode;
  inset?: BusinessScreenInset;
  // Algunas pantallas de Figma combinan contenido compacto con acciones holgadas.
  actionsInset?: BusinessScreenInset;
  // Listas y avisos usan 16 entre bloques; el resto de pantallas, 20.
  gap?: Extract<SpacingToken, 16 | 20>;
};

const insets = {
  compact: { content: spacing[20], actions: spacing[12] },
  comfortable: { content: spacing[24], actions: spacing[24] },
} as const satisfies Record<BusinessScreenInset, object>;

export function BusinessScreen({
  children,
  actions,
  inset = 'compact',
  actionsInset = inset,
  gap = 20,
}: BusinessScreenProps) {
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingVertical: insets[inset].content, gap: spacing[gap] },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
        {actions && (
          <View style={[styles.actions, { paddingVertical: insets[actionsInset].actions }]}>
            {actions}
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.neutral[50] },
  content: { paddingHorizontal: spacing[24] },
  actions: { gap: spacing[12], paddingHorizontal: spacing[24] },
});
