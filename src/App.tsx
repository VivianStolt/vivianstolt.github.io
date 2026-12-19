import { HashRouter } from 'react-router'
import { AppRoutes } from './AppRoutes.tsx'
import { LanguageProvider } from './i18n/LanguageContext.tsx'

// HashRouter (URLs like /#/projects) so deep links work on GitHub Pages without a server.
function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </LanguageProvider>
  )
}

export default App
