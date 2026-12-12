import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { saveGame } from '../storage/games';
import { Colors } from '../constants/theme';

interface Props {
  title: string;
}

// Top bar of the game page template: title on the left, Exit in the top-right corner.
export default function GameTopBar({ title }: Props) {
  const { t } = useTranslation();
  const { game, exitGame } = useGameStore();

  const handleExit = () => {
    Alert.alert(
      t('activeGame.endGameTitle'),
      t('activeGame.endGameBody'),
      [
        { text: t('activeGame.cancel'), style: 'cancel' },
        {
          text: t('activeGame.endGame'),
          style: 'destructive',
          onPress: async () => {
            if (game && game.rounds.length > 0) {
              await saveGame({ ...game, endedAt: new Date().toISOString() });
            }
            exitGame();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.header}>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <Pressable onPress={handleExit} style={styles.exitBtn} accessibilityLabel={t('activeGame.exit')}>
        <Text style={styles.exitTxt}>{t('activeGame.exit')}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8,
  },
  title: { flex: 1, fontSize: 20, fontWeight: '600', color: Colors.textSecondary },
  exitBtn: { paddingHorizontal: 12, paddingVertical: 8 },
  exitTxt: { color: Colors.danger, fontSize: 16 },
});
