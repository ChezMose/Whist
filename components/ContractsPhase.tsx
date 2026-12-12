import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Colors } from '../constants/theme';
import StepCard from './StepCard';
import GameTopBar from './GameTopBar';

export default function ContractsPhase() {
  const { t } = useTranslation();
  const {
    game, activeRound,
    setTrickCount, setContract, confirmContract, previousContract,
    cancelContracts,
  } = useGameStore();

  const [trickCountConfirmed, setTrickCountConfirmed] = useState(
    () => (activeRound?.trickCount ?? 0) > 0,
  );
  const [trickCountValue, setTrickCountValue] = useState(
    () => activeRound?.trickCount || 1,
  );
  const [value, setValue] = useState(0);

  const currentPlayerIndex = activeRound?.currentPlayerIndex ?? 0;

  useEffect(() => {
    if (!game || !activeRound || !trickCountConfirmed) return;
    const firstIdx = game.rounds.length % game.players.length;
    const p = game.players[(firstIdx + activeRound.currentPlayerIndex) % game.players.length];
    setValue(activeRound.contracts[p.id] ?? 0);
  }, [currentPlayerIndex, trickCountConfirmed]);

  if (!game || !activeRound) return null;

  // A 52-card deck dealt evenly between the players.
  const maxTrickCount = Math.floor(52 / game.players.length);

  // ── Step 0: ask how many tricks are in this round ──────────────────────────
  if (!trickCountConfirmed) {
    const handleConfirmTrickCount = () => {
      setTrickCount(trickCountValue);
      setTrickCountConfirmed(true);
    };

    return (
      <View style={styles.screen}>
        <GameTopBar title={t('contracts.roundSetup')} />

        <View style={styles.container}>
          <StepCard
            heading={t('contracts.tricksLabel')}
            prompt={t('contracts.tricksPrompt')}
            value={trickCountValue}
            onChange={setTrickCountValue}
            min={1}
            max={maxTrickCount}
            stepperLabel={t('contracts.tricksInRound')}
          />

          <View style={styles.btnRow}>
            <Pressable
              style={styles.prevBtn}
              onPress={cancelContracts}
              accessibilityLabel={t('contracts.previous')}
            >
              <Text style={styles.prevTxt}>{t('contracts.previous')}</Text>
            </Pressable>

            <Pressable style={styles.nextBtn} onPress={handleConfirmTrickCount} accessibilityLabel={t('contracts.next')}>
              <Text style={styles.nextTxt}>{t('contracts.next')}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  // ── Step 1+: player contract entry ────────────────────────────────────────
  const firstPlayerIndex = game.rounds.length % game.players.length;
  const player = game.players[(firstPlayerIndex + activeRound.currentPlayerIndex) % game.players.length];
  const isFirst = activeRound.currentPlayerIndex === 0;
  const isLast = activeRound.currentPlayerIndex === game.players.length - 1;
  const progress = `${activeRound.currentPlayerIndex + 1} / ${game.players.length}`;

  // Contracts of the players before the current one in round order. Later
  // players' values may still be stored after going back, so they are ignored.
  let previousContractsSum = 0;
  for (let i = 0; i < activeRound.currentPlayerIndex; i++) {
    const p = game.players[(firstPlayerIndex + i) % game.players.length];
    previousContractsSum += activeRound.contracts[p.id] ?? 0;
  }
  const remaining = activeRound.trickCount - previousContractsSum;
  const blocked = isLast && previousContractsSum + value === activeRound.trickCount;

  const handleNext = () => {
    if (blocked) return;
    setContract(player.id, value);
    confirmContract();
  };

  const handlePrevious = () => {
    if (isFirst) {
      cancelContracts();
      return;
    }
    previousContract();
  };

  return (
    <View style={styles.screen}>
      <GameTopBar title={t('contracts.phase', { progress })} />

      <View style={styles.container}>
        <StepCard
          color={player.color}
          state={{ label: t('contracts.remaining'), value: remaining }}
          heading={player.name}
          prompt={t('contracts.winPrompt')}
          value={value}
          onChange={setValue}
          max={activeRound.trickCount}
          stepperLabel={`${player.name} contract`}
          warning={blocked ? t('contracts.blocked', { count: activeRound.trickCount }) : undefined}
        />

        <View style={styles.btnRow}>
          <Pressable
            style={styles.prevBtn}
            onPress={handlePrevious}
            accessibilityLabel={t('contracts.previous')}
          >
            <Text style={styles.prevTxt}>{t('contracts.previous')}</Text>
          </Pressable>

          <Pressable
            style={[styles.nextBtn, blocked && styles.nextBtnDisabled]}
            onPress={handleNext}
            disabled={blocked}
            accessibilityLabel={isLast ? t('contracts.done') : t('contracts.next')}
          >
            <Text style={[styles.nextTxt, blocked && styles.nextTxtDisabled]}>
              {isLast ? t('contracts.done') : t('contracts.next')}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, padding: 16 },
  btnRow: {
    flexDirection: 'row', gap: 12, marginTop: 16,
  },
  prevBtn: {
    flex: 1, borderRadius: 12, height: 56, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: Colors.border,
  },
  prevTxt: { color: Colors.textSecondary, fontSize: 16, fontWeight: '600' },
  nextBtn: {
    flex: 1, backgroundColor: Colors.accent, borderRadius: 12,
    height: 56, alignItems: 'center', justifyContent: 'center',
  },
  nextBtnDisabled: { backgroundColor: Colors.surfaceHigh, opacity: 0.5 },
  nextTxt: { color: '#000', fontSize: 18, fontWeight: 'bold' },
  nextTxtDisabled: { color: Colors.textSecondary },
});
