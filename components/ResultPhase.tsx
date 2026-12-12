import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { saveGame } from '../storage/games';
import { Colors } from '../constants/theme';
import StepCard from './StepCard';
import GameTopBar from './GameTopBar';

export default function ResultPhase() {
  const { t } = useTranslation();
  const { game, activeRound, setResult, confirmResult, previousResult, cancelResult } = useGameStore();

  if (!game || !activeRound) return null;

  const firstPlayerIndex = game.rounds.length % game.players.length;
  const player = game.players[(firstPlayerIndex + activeRound.currentPlayerIndex) % game.players.length];
  const contract = activeRound.contracts[player.id] ?? 0;
  const isFirst = activeRound.currentPlayerIndex === 0;
  const isLast = activeRound.currentPlayerIndex === game.players.length - 1;
  const progress = `${activeRound.currentPlayerIndex + 1} / ${game.players.length}`;
  const maxTrickCount = Math.floor(52 / game.players.length);

  // Results of the players before the current one in round order. Later
  // players' values may still be stored (going back, editing the previous
  // round), so they are ignored.
  let previousResultsSum = 0;
  for (let i = 0; i < activeRound.currentPlayerIndex; i++) {
    const p = game.players[(firstPlayerIndex + i) % game.players.length];
    previousResultsSum += activeRound.results[p.id] ?? 0;
  }
  const remaining = activeRound.trickCount - previousResultsSum;

  // A player cannot win more tricks than remain, and the last player wins
  // exactly the tricks that remain.
  const isRejected = (v: number) => (isLast ? v !== remaining : v > remaining);

  const known = activeRound.results[player.id] ?? null;
  const knownAllowed = known !== null && !isRejected(known);

  const handleSelect = async (v: number) => {
    setResult(player.id, v);
    confirmResult();
    if (isLast) {
      const updatedGame = useGameStore.getState().game;
      if (updatedGame) {
        await saveGame(updatedGame);
      }
    }
  };

  const handlePrevious = () => {
    if (isFirst) {
      cancelResult();
      return;
    }
    previousResult();
  };

  return (
    <View style={styles.screen}>
      <GameTopBar title={t('result.phase', { progress })} />

      <View style={styles.container}>
        <StepCard
          color={player.color}
          state={{ label: t('result.remaining'), value: remaining }}
          heading={player.name}
          details={t('result.contract', { n: contract })}
          prompt={t('result.wonPrompt')}
          value={known}
          onSelect={handleSelect}
          max={activeRound.trickCount}
          limit={maxTrickCount}
          isRejected={isRejected}
          padLabel={`${player.name} result`}
        />

        <View style={styles.btnRow}>
          <Pressable
            style={styles.prevBtn}
            onPress={handlePrevious}
            accessibilityLabel={t('result.previous')}
          >
            <Text style={styles.prevTxt}>{t('result.previous')}</Text>
          </Pressable>

          {known !== null ? (
            <Pressable
              style={[styles.nextBtn, !knownAllowed && styles.nextBtnDisabled]}
              onPress={() => knownAllowed && handleSelect(known)}
              disabled={!knownAllowed}
              accessibilityLabel={isLast ? t('result.confirmRound') : t('result.next')}
            >
              <Text style={[styles.nextTxt, !knownAllowed && styles.nextTxtDisabled]}>
                {isLast ? t('result.confirmRound') : t('result.next')}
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
