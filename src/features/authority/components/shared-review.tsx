import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Decision } from '@/features/events';
import { CloseIcon } from '@/shared/components';
import { overlayColors, palette, radius, sizes, spacing, typography } from '@/shared/theme';

import { EyeIcon } from './icons';

// Medidas de «Authority / Viewer count», «Reviewer / Avatar» y «Sheet / Personas viendo la
// evidencia» (Figma 502:6962).
const COUNT_WIDTH = 64;
const COUNT_HEIGHT = 36;
const EYE_SIZE = 18;
const EYE_STROKE = 1.35;
const AVATAR_SIZE = 26;
const CLOSE_SIZE = 36;
const CLOSE_ICON_SIZE = 16;
const CLOSE_STROKE = 1.6;
const REVIEWER_ROW_HEIGHT = 52;
const JUST_NOW_MS = 60_000;

export type ReviewerEntry = { name: string; isSelf: boolean };

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');
}

function Avatar({ name }: { name: string }) {
  return (
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>{initials(name)}</Text>
    </View>
  );
}

// Contador de quienes ven la evidencia (incluida la autoridad actual); abre la lista.
export function ViewerCount({ reviewers }: { reviewers: ReviewerEntry[] }) {
  const [open, setOpen] = useState(false);
  const count = reviewers.length;
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${count} ${count === 1 ? 'persona' : 'personas'} viendo esta evidencia`}
        accessibilityHint="Muestra quiénes revisan ahora"
        hitSlop={(sizes.minTouchTarget - COUNT_HEIGHT) / 2}
        onPress={() => setOpen(true)}
        style={styles.count}
      >
        <EyeIcon color={palette.neutral[600]} size={EYE_SIZE} strokeWidth={EYE_STROKE} />
        <Text style={styles.countText}>{count}</Text>
      </Pressable>
      <ReviewersSheet visible={open} reviewers={reviewers} onClose={() => setOpen(false)} />
    </>
  );
}

type ReviewersSheetProps = { visible: boolean; reviewers: ReviewerEntry[]; onClose: () => void };

function ReviewersSheet({ visible, reviewers, onClose }: ReviewersSheetProps) {
  const count = reviewers.length;
  const insets = useSafeAreaInsets();
  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <Pressable accessibilityLabel="Cerrar lista" style={styles.scrim} onPress={onClose} />
      <View
        accessibilityViewIsModal
        style={[styles.sheet, { paddingBottom: spacing[24] + insets.bottom }]}
      >
        <View style={styles.sheetHeading}>
          <Text accessibilityRole="header" style={styles.sheetTitle}>
            Viendo esta evidencia
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cerrar lista"
            hitSlop={(sizes.minTouchTarget - CLOSE_SIZE) / 2}
            onPress={onClose}
            style={styles.close}
          >
            <CloseIcon
              color={palette.neutral[700]}
              size={CLOSE_ICON_SIZE}
              strokeWidth={CLOSE_STROKE}
            />
          </Pressable>
        </View>
        <Text style={styles.sheetSubtitle}>
          {count === 1 ? 'Solo tú por ahora' : `${count} personas · incluyéndote`}
        </Text>
        {reviewers.map((reviewer) => (
          <View
            key={`${reviewer.name}-${reviewer.isSelf}`}
            accessible
            accessibilityLabel={`${reviewer.name}, revisando ahora${reviewer.isSelf ? ', tú' : ''}`}
            style={styles.reviewer}
          >
            <Avatar name={reviewer.name} />
            <View style={styles.reviewerCopy}>
              <Text style={styles.reviewerName}>{reviewer.name}</Text>
              <Text style={styles.reviewerMeta}>
                {reviewer.isSelf ? 'Revisando ahora · Tú' : 'Revisando ahora'}
              </Text>
            </View>
          </View>
        ))}
        <Text style={styles.sheetNote}>La lista se actualiza mientras revisas.</Text>
      </View>
    </Modal>
  );
}

function whenDecided(decidedAt: string) {
  const elapsed = Date.now() - new Date(decidedAt).getTime();
  if (elapsed < JUST_NOW_MS) return 'Hace un momento';
  return new Intl.DateTimeFormat('es-PE', { hour: 'numeric', minute: '2-digit' }).format(
    new Date(decidedAt),
  );
}

// «Decision / Confirmada por otra autoridad»: responsable de la decisión aceptada y solo lectura.
export function DecisionOwner({ decision }: { decision: Decision }) {
  const verb = decision.outcome === 'confirmed' ? 'Confirmada' : 'Descartada';
  const title = `${verb} por ${decision.actorName}`;
  const meta = `${whenDecided(decision.decidedAt)} · Solo lectura`;
  return (
    <View accessible accessibilityLabel={`${title}. ${meta}`} style={styles.decision}>
      <Avatar name={decision.actorName} />
      <View style={styles.reviewerCopy}>
        <Text style={styles.reviewerName}>{title}</Text>
        <Text style={styles.reviewerMeta}>{meta}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  count: {
    width: COUNT_WIDTH,
    height: COUNT_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[6],
    borderWidth: 1,
    borderColor: palette.neutral[200],
    borderRadius: radius.pill,
    backgroundColor: palette.neutral[0],
  },
  countText: { ...typography.signalLabel13, color: palette.neutral[700] },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.brand[100],
  },
  avatarText: { ...typography.signalLabel12, color: palette.brand[700] },
  scrim: { flex: 1, backgroundColor: overlayColors.blocking },
  sheet: {
    gap: spacing[12],
    paddingTop: spacing[16],
    paddingHorizontal: spacing[24],
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    backgroundColor: palette.neutral[0],
  },
  sheetHeading: {
    minHeight: CLOSE_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[12],
  },
  sheetTitle: { ...typography.groupTitle18, color: palette.neutral[900], flex: 1 },
  close: {
    width: CLOSE_SIZE,
    height: CLOSE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.neutral[50],
  },
  sheetSubtitle: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
  reviewer: {
    minHeight: REVIEWER_ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    paddingHorizontal: spacing[12],
  },
  reviewerCopy: { flex: 1, gap: spacing[2] },
  reviewerName: { ...typography.signalLabel12, color: palette.brand[900] },
  reviewerMeta: { ...typography.signalBody12Comfortable, color: palette.neutral[600] },
  sheetNote: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
  decision: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[12],
    borderWidth: 1,
    borderColor: palette.success[600],
    borderRadius: radius.sm,
    backgroundColor: palette.success[50],
  },
});
