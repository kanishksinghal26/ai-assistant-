// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
          <div className="text-center p-8 bg-gray-800 rounded-xl shadow-2xl border border-gray-700">
            <h1 className="text-2xl font-bold mb-4 text-red-400">System Malfunction</h1>
            <p className="text-gray-400 mb-6">InfinityX encountered a critical error.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
            >
              Reboot System
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [sidebarOpen, setSidebarOpen] = React.useState(false);
    const [activeChatId, setActiveChatId] = React.useState('new');
    const [history, setHistory] = React.useState([]); // Clean history by default as requested
    
    // Modal States
    const [showHelp, setShowHelp] = React.useState(false);
    const [showActivity, setShowActivity] = React.useState(false);
    const [showSettings, setShowSettings] = React.useState(false);

    const handleNewChat = () => {
        setActiveChatId('new');
        // Logic to reset chat view handled via key or prop in ChatInterface
        // For simplicity, we can force a re-render or notify ChatInterface
        window.dispatchEvent(new CustomEvent('infinityx-new-chat'));
    };

    return (
      <div className="flex h-screen bg-[var(--bg-dark)] overflow-hidden" data-name="app" data-file="app.js">
        
        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
            <div 
                className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                onClick={() => setSidebarOpen(false)}
            ></div>
        )}

        <Sidebar 
            isOpen={sidebarOpen} 
            onClose={() => setSidebarOpen(false)}
            onNewChat={handleNewChat}
            history={history}
            activeChatId={activeChatId}
            onSelectChat={setActiveChatId}
            onOpenHelp={() => setShowHelp(true)}
            onOpenActivity={() => setShowActivity(true)}
            onOpenSettings={() => setShowSettings(true)}
        />

        <main className="flex-1 flex flex-col min-w-0">
            <ChatInterface 
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                setHistory={setHistory}
            />
        </main>

        {/* Modals */}
        <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
        <ActivityModal isOpen={showActivity} onClose={() => setShowActivity(false)} />
        <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />

      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);