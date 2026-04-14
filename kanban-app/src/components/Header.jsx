function Header({ darkMode, onToggleDarkMode, onAddColumn }) {
  return (
    <header className={`fixed top-0 left-0 right-0 h-16 z-50 backdrop-blur-md ${
      darkMode
        ? 'bg-dark-bg/90 border-dark-border'
        : 'bg-light-bg/90 border-light-border'
    } border-b`}>
      <div className="h-full max-w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-primary to-emerald-400 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
            </svg>
          </div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold hidden sm:block">
            <span className="text-accent-primary">Kanban</span>
            <span className={darkMode ? 'text-gray-100' : 'text-gray-900'}>Flow</span>
          </h1>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={onToggleDarkMode}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
              darkMode
                ? 'bg-dark-bg-tertiary hover:bg-dark-border text-yellow-400'
                : 'bg-light-bg-tertiary hover:bg-light-border text-gray-600'
            }`}
            aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
          >
            {darkMode ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Add column button */}
          <button
            onClick={onAddColumn}
            className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              darkMode
                ? 'bg-accent-primary hover:bg-emerald-400 text-white'
                : 'bg-accent-primary hover:bg-emerald-500 text-white'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Nova Coluna</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header