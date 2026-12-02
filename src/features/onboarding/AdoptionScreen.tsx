import { useState } from 'react';
import { Keyboard, Pressable, ScrollView, StyleSheet, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { mochiPalette } from '../../../assets/characters/mochiPalette';
import { StatusIndicators } from '@/components/game/StatusIndicators';
import { Mochi } from '@/components/monster/Mochi';
import { GameButton } from '@/components/ui/GameButton';
import { GameText } from '@/components/ui/GameText';
import { Icon } from '@/components/ui/Icon';
import { StoryBackdrop } from '@/components/ui/StoryBackdrop';
import { statDetails } from '@/constants/rooms';
import { adoptMonster, defaultNickname, maxNicknameLength, petMonster } from '@/engine/game';
import { tapFeedback } from '@/services/feedback';
import { useGame } from '@/stores/gameStore';
import { colors, fonts } from '@/theme/theme';
import { monsterColors, type MonsterColor, type Stat } from '@/types/game';

export function AdoptionScreen() {
  const [step, setStep] = useState<'welcome' | 'adopt' | 'tutorial'>('welcome');
  const [color, setColor] = useState<MonsterColor>('lavender');
  const [nickname, setNickname] = useState('');
  const [petCount, setPetCount] = useState(0);
  const [tip, setTip] = useState<Stat>();
  const [saving, setSaving] = useState(false);
  const saveFailed = useGame((state) => state.saveFailed);
  const adopt = useGame((state) => state.adopt);
  const { width, height } = useWindowDimensions();
  const adoptedName = nickname.trim() || defaultNickname;
  const tutorial = step === 'tutorial';
  const welcoming = step === 'welcome';
  const monsterSize = Math.min(width * .64, height * (welcoming ? .32 : .25), welcoming ? 264 : 205);
  const preview = adoptMonster({ nickname: adoptedName, color }, 0);

  function advance() {
    Keyboard.dismiss();
    tapFeedback();
    setStep(welcoming ? 'adopt' : 'tutorial');
  }

  async function start() {
    tapFeedback();
    setSaving(true);
    const saved = await adopt({ nickname: adoptedName, color });
    if (!saved) setSaving(false);
  }

  return (
    <View style={styles.screen}>
      <StoryBackdrop />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.chrome}>
            {!welcoming && (
              <Pressable accessibilityRole="button" accessibilityLabel="Back" style={styles.back} disabled={saving}
                onPress={() => { tapFeedback(); setStep(tutorial ? 'adopt' : 'welcome'); }}>
                <Icon name="back" size={24} />
              </Pressable>
            )}
            <View style={styles.steps} accessible accessibilityLabel={`Step ${welcoming ? 1 : tutorial ? 3 : 2} of 3`}>
              {(['welcome', 'adopt', 'tutorial'] as const).map((item) => (
                <View key={item} style={[styles.dot, step === item && styles.activeDot]} />
              ))}
            </View>
          </View>
          <View style={styles.story}>
            <GameText kind="title" accessibilityRole="header" style={[styles.title, welcoming && styles.welcomeTitle]}>
              {welcoming ? 'My Little\nMonster' : tutorial ? 'Say hello!' : 'Adopt a monster'}
            </GameText>
            <GameText style={styles.subtitle}>
              {welcoming ? 'Meet Mochi, a little monster looking for a home.' : tutorial ? `Tap ${adoptedName} for a little happy wiggle.` : 'Choose a color and a nickname for your new friend.'}
            </GameText>
            <View style={styles.hero}>
              <Icon name="star" size={26} />
              <Mochi color={color} size={monsterSize} animation={tutorial && petCount > 0 ? 'happy' : welcoming ? 'excited' : 'idle'}
                reaction={tutorial ? petCount : 0} label={`Pet ${adoptedName}`}
                onPress={tutorial ? () => { tapFeedback(); setPetCount((count) => count + 1); } : undefined} />
              <Icon name={tutorial ? 'happiness' : 'star'} size={22} />
            </View>
            {step === 'adopt' && (
              <View style={styles.adoption}>
                <View style={styles.swatches}>
                  {monsterColors.map((option) => (
                    <Pressable key={option} accessibilityRole="radio" accessibilityLabel={mochiPalette[option].name}
                      accessibilityState={{ checked: color === option }} onPress={() => { setColor(option); tapFeedback(); }}
                      style={[styles.swatch, color === option && styles.selectedSwatch]}>
                      <View style={[styles.sample, { backgroundColor: mochiPalette[option].main }]}>
                        {color === option && <Icon name="check" size={22} tint={colors.ink} />}
                      </View>
                      <GameText style={styles.colorLabel}>{mochiPalette[option].name}</GameText>
                    </Pressable>
                  ))}
                </View>
                <GameText kind="heavy" style={styles.fieldLabel}>Nickname</GameText>
                <TextInput accessibilityLabel="Monster nickname" style={styles.input} placeholder={defaultNickname} placeholderTextColor="#766084"
                  value={nickname} onChangeText={setNickname} maxLength={maxNicknameLength} autoCorrect={false} autoCapitalize="words"
                  autoComplete="off" returnKeyType="done" />
              </View>
            )}
            {tutorial && (
              <View style={styles.tutorial}>
                <StatusIndicators stats={petCount > 0 ? petMonster(preview, 0).stats : preview.stats}
                  onSelect={(stat) => { tapFeedback(); setTip(stat); }} />
                <GameText style={styles.tip} accessibilityLiveRegion="polite">
                  {tip ? statDetails[tip].description : petCount > 0 ? 'See that? Happiness went up! Tap a meter to learn more.' : 'These four meters show how your monster feels.'}
                </GameText>
              </View>
            )}
          </View>
          <View style={styles.actions}>
            {tutorial && saveFailed && <GameText style={styles.tip} accessibilityLiveRegion="polite">Your adoption couldn’t be saved. Try again.</GameText>}
            <GameButton label={welcoming ? 'Meet Mochi' : tutorial ? saving ? 'Saving…' : 'Start playing' : 'Adopt my monster'} arrow
              disabled={tutorial && (petCount === 0 || saving)} onPress={tutorial ? start : advance} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.lilac },
  safe: { flex: 1 },
  scroll: { flexGrow: 1, width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 6, paddingBottom: 16 },
  chrome: { minHeight: 49, alignItems: 'center', justifyContent: 'center' },
  back: { position: 'absolute', left: 0, width: 49, height: 49, borderRadius: 18, borderWidth: 1, borderColor: colors.border,
    backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' },
  steps: { flexDirection: 'row', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 5, backgroundColor: '#D6BFE2' },
  activeDot: { width: 20, backgroundColor: colors.purple },
  story: { flex: 1, justifyContent: 'center', gap: 10, paddingVertical: 12 },
  title: { fontSize: 39, textAlign: 'center', lineHeight: 44 },
  welcomeTitle: { fontSize: 59, lineHeight: 61, color: colors.purpleDark, textShadowColor: '#FFFFFF', textShadowOffset: { width: 0, height: 4 }, textShadowRadius: 1 },
  subtitle: { color: colors.muted, fontSize: 17, textAlign: 'center', lineHeight: 23, paddingHorizontal: 10 },
  hero: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  adoption: { backgroundColor: colors.paper, padding: 12, borderRadius: 23, borderWidth: 1, borderBottomWidth: 3, borderColor: '#EFD6D7', gap: 8 },
  swatches: { flexDirection: 'row', gap: 6 },
  swatch: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 5, borderRadius: 14, borderWidth: 1, borderColor: 'transparent', gap: 3 },
  selectedSwatch: { backgroundColor: '#F6EBFC', borderColor: '#D8BBEA' },
  sample: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#6C4C8533' },
  colorLabel: { fontSize: 12 },
  fieldLabel: { fontSize: 14, marginTop: 1 },
  input: { color: colors.ink, fontFamily: fonts.heavy, fontSize: 17, borderWidth: 1.5, borderColor: '#E1CFEA', borderRadius: 14, backgroundColor: '#FBF5FD', minHeight: 48, paddingHorizontal: 12, paddingVertical: 7 },
  tutorial: { gap: 8 },
  tip: { fontSize: 14, lineHeight: 19, color: colors.muted, textAlign: 'center' },
  actions: { gap: 8 },
});
