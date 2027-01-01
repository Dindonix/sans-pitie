import { Anton_400Regular } from '@expo-google-fonts/anton/400Regular'
import { Archivo_400Regular } from '@expo-google-fonts/archivo/400Regular'
import { Archivo_600SemiBold } from '@expo-google-fonts/archivo/600SemiBold'
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { createGame } from './game/game'
import { useDocumentLanguage } from './hooks/useDocumentLanguage'
import { useSavedState } from './hooks/useSavedState'
import { TEXTS, TextsContext } from './i18n/TextsContext'
import { GamePage } from './pages/GamePage/GamePage'
import { HomePage } from './pages/HomePage/HomePage'
import { SetupPage } from './pages/SetupPage/SetupPage'
import type { Game, Settings } from './types/game'

SplashScreen.preventAutoHideAsync()

type PageName = 'home' | 'setup' | 'game'

export default function App() {
  const [fontsLoaded, fontsError] = useFonts({
    Anton_400Regular,
    Archivo_400Regular,
    Archivo_600SemiBold,
  })
  const [state, setState] = useSavedState()
  const [page, setPage] = useState<PageName>('home')
  // Without its fonts, the game is still playable.
  const ready = (fontsLoaded || fontsError !== null) && state !== null

  useEffect(() => {
    if (ready) SplashScreen.hide()
  }, [ready])
  useDocumentLanguage(state?.settings.language)

  if (!ready) return null

  const { game, settings } = state
  const changeSettings = (next: Settings) => setState({ ...state, settings: next })
  const changeGame = (next: Game) => setState({ ...state, game: next })

  function startGame(names: string[]) {
    // The cards already seen stay out of the deck from one game to the next.
    changeGame(createGame(names, { seenCardIds: game?.seenCardIds }))
    setPage('game')
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <TextsContext value={TEXTS[settings.language]}>
        {page === 'home' && (
          <HomePage
            game={game}
            settings={settings}
            onChangeSettings={changeSettings}
            onResume={() => setPage('game')}
            onNewGame={() => setPage('setup')}
          />
        )}
        {page === 'setup' && (
          <SetupPage
            game={game}
            settings={settings}
            onChangeSettings={changeSettings}
            onStart={startGame}
            onBack={() => setPage('home')}
          />
        )}
        {page === 'game' && game && (
          <GamePage
            game={game}
            settings={settings}
            onChangeGame={changeGame}
            onChangeSettings={changeSettings}
            onQuit={() => setPage('home')}
          />
        )}
      </TextsContext>
    </SafeAreaProvider>
  )
}
