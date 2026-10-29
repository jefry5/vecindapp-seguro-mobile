import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { palette, spacing } from '@/shared/theme';

type AuthLayoutProps = {
  children: ReactNode;
  actions?: ReactNode;
  contentTopSpacing?: number;
};

export function AuthLayout({
  children,
  actions,
  contentTopSpacing = spacing[28],
}: AuthLayoutProps) {
  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.content, { paddingTop: contentTopSpacing }]}>{children}</View>
          {actions && <View style={styles.actions}>{actions}</View>}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function FlexibleSpace() {
  return <View style={styles.flexibleSpace} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.neutral[50] },
  scrollContent: { flexGrow: 1, paddingHorizontal: spacing[28] },
  content: { flexGrow: 1, gap: spacing[16] },
  actions: { gap: spacing[12], paddingTop: spacing[12], paddingBottom: spacing[28] },
  flexibleSpace: { flexGrow: 1 },
});
