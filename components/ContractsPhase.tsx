import { useState } from 'react';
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

  if (!game || !activeRound) return null;

  // A 52-card deck dealt evenly between the players.
  const maxTrickCount = Math.floor(52 / game.players.length);

  // ── Step 0: ask how many tricks are in this round ──────────────────────────
  if (!trickCountConfirmed) {
    const known = activeRound.trickCount > 0 ? activeRound.trickCount : null;

    const handleSelect = (v: number) => {
      setTrickCount(v);
      setTrickCountConfirmed(true);
    };

    return (
      <View style={styles.screen}>
        <GameTopBar title={t('contracts.roundSetup')} />

        <View style={styles.container}>
          <StepCard
            heading={t('contracts.tricksLabel')}
            prompt={t('contracts.tricksPrompt')}
            value={known}
            onSelect={handleSelect}
            max={maxTrickCount}
            limit={maxTrickCount}
            isRejected={(v) => v === 0}
            padLabel={t('contracts.tricksInRound')}
          />

          <View style={styles.btnRow}>
            <Pressable
              style={styles.prevBtn}
              onPress={cancelContracts}
              accessibilityLabel={t('contracts.previous')}
            >
              <Text style={styles.prevTxt}>{t('contracts.previous')}</Text>
            </Pressable>

            {known !== null ? (
              <Pressable
                style={styles.nextBtn}
                onPress={() => handleSelect(known)}
                accessibilityLabel={t('contracts.next')}
              >
                <Text style={styles.nextTxt}>{t('contracts.next')}</Text>
              </Pressable>
            ) : (
              <View style={styles.btnSlot} />
            )}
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

  // The last player may not bring the total of contracts to the trick count.
  const isRejected = (v: number) =>
    isLast && previousContractsSum + v === activeRound.trickCount;

  const known = activeRound.contracts[player.id] ?? null;
  const knownAllowed = known !== null && !isRejected(known);

  const handleSelect = (v: number) => {
    setContract(player.id, v);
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
          value={known}
          onSelect={handleSelect}
          max={activeRound.trickCount}
          limit={maxTrickCount}
          isRejected={isRejected}
          padLabel={`${player.name} contract`}
        />

        <View style={styles.btnRow}>
          <Pressable
            style={styles.prevBtn}
            onPress={handlePrevious}
            accessibilityLabel={t('contracts.previous')}
          >
            <Text style={styles.prevTxt}>{t('contracts.previous')}</Text>
          </Pressable>

          {known !== null ? (
            <Pressable
              style={[styles.nextBtn, !knownAllowed && styles.nextBtnDisabled]}
              onPress={() => knownAllowed && handleSelect(known)}
              disabled={!knownAllowed}
              accessibilityLabel={isLast ? t('contracts.done') : t('contracts.next')}
            >
              <Text style={[styles.nextTxt, !knownAllowed && styles.nextTxtDisabled]}>
                {isLast ? t('contracts.done') : t('contracts.next')}
              </Text>
            </Pressable>
          ) : (
            <View style={styles.btnSlot} />
          )}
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
  btnSlot: { flex: 1 },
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
