import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { palette, spacing, type SpacingToken } from '@/shared/theme';

export type ScreenLayoutInset = 'compact' | 'comfortable';

type ScreenLayoutProps = {
  children: ReactNode;
  actions?: ReactNode;
  // Banda a todo el ancho sobre el contenido (HeroHeader); se extiende bajo la barra de estado.
  hero?: ReactNode;
  inset?: ScreenLayoutInset;
  // Algunas pantallas de Figma combinan contenido compacto con acciones holgadas.
  actionsInset?: ScreenLayoutInset;
  // Listas y avisos usan 16 entre bloques; el resto de pantallas, 20.
  gap?: Extract<SpacingToken, 16 | 20>;
};

const insets = {
  compact: { content: spacing[20], actions: spacing[12] },
  comfortable: { content: spacing[24], actions: spacing[24] },
} as const satisfies Record<ScreenLayoutInset, object>;

export function ScreenLayout({
  children,
  actions,
  hero,
  inset = 'compact',
  actionsInset = inset,
  gap = 20,
}: ScreenLayoutProps) {
  return (
    <SafeAreaView edges={hero ? [] : ['top']} style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        <ScrollView keyboardShouldPersistTaps="handled">
          {hero}
          <View
            style={[styles.content, { paddingVertical: insets[inset].content, gap: spacing[gap] }]}
          >
            {children}
          </View>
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
  // Barra fija de acciones: el borde superior separa el contenido que se desplaza por debajo.
  actions: {
    gap: spacing[12],
    paddingHorizontal: spacing[24],
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.neutral[200],
    backgroundColor: palette.neutral[50],
  },
});
