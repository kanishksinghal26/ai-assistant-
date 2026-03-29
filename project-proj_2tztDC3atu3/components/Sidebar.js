function Sidebar({ 
    isOpen, 
    onClose, 
    onNewChat, 
    history, 
    activeChatId, 
    onSelectChat,
    onOpenHelp,
    onOpenActivity,
    onOpenSettings
}) {
    const logoUrl = "https://app.trickle.so/storage/public/images/usr_17a68f4758000001/966f2912-6bd0-4282-a3f4-d5cfc3718752.png";

    return (
        <aside 
            className={`fixed inset-y-0 left-0 z-50 w-[280px] bg-[var(--bg-sidebar)] border-r border-[#333] transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            data-name="Sidebar"
            data-file="components/Sidebar.js"
        >
            <div className="flex flex-col h-full">
                {/* Logo Area */}
                <div className="p-4 pt-6 flex justify-between items-center">
                    <button 
                        onClick={onClose} 
                        className="md:hidden text-[#c4c7c5] hover:bg-[#333537] p-2 rounded-full"
                    >
                        <span className="icon-menu"></span>
                    </button>
                    <div className="hidden md:flex items-center gap-2 pl-2">
                         <button className="text-[#c4c7c5] hover:bg-[#333537] p-2 rounded-full">
                            <span className="icon-menu text-xl"></span>
                        </button>
                    </div>
                </div>

                {/* New Chat Button */}
                <div className="px-4 pb-4">
                    <button 
                        onClick={() => {
                            onNewChat();
                            if (window.innerWidth < 768) onClose();
                        }}
                        className="bg-[#1e1f20] hover:bg-[#333537] text-[#e3e3e3] rounded-full py-3 px-4 w-auto min-w-[140px] flex items-center gap-3 transition-colors shadow-sm"
                    >
                        <span className="icon-plus text-xl text-[#8e918f]"></span>
                        <span className="font-medium text-sm">New chat</span>
                    </button>
                </div>

                {/* Sponsored Ad Slot */}
                <div className="px-4 pb-2">
                    <a 
                        href="https://www.youtube.com/watch?v=oXmZGaF_T70" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block bg-gradient-to-r from-[#1e1f20] to-[#252525] border border-[#333] rounded-xl p-3 hover:border-[#4da6ff] transition-all group"
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] uppercase tracking-wider text-[#4da6ff] font-bold">Featured Song</span>
                            <span className="icon-external-link text-[10px] text-[#8e918f]"></span>
                        </div>
                        <div className="flex gap-3 items-center">
                            <div className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center flex-shrink-0 text-white">
                                <span className="icon-play text-lg fill-white"></span>
                            </div>
                            <div className="min-w-0">
                                <div className="text-sm font-medium text-[#e3e3e3] truncate group-hover:text-[#4da6ff] transition-colors">Andhero mein ek</div>
                                <div className="text-xs text-[#8e918f] truncate">Listen on YouTube</div>
                            </div>
                        </div>
                    </a>
                </div>

                {/* History List */}
                <div className="flex-1 overflow-y-auto px-2 py-2">
                    <div className="px-4 py-2 text-xs font-medium text-[#e3e3e3] mb-2">
                        Recent
                    </div>
                    {history.length === 0 ? (
                        <div className="px-4 text-xs text-[#8e918f] italic">
                            No recent chats yet.
                        </div>
                    ) : (
                        history.map((chat) => (
                            <button
                                key={chat.id}
                                onClick={() => {
                                    onSelectChat(chat.id);
                                    if (window.innerWidth < 768) onClose();
                                }}
                                className={`w-full text-left px-4 py-2 rounded-full text-sm truncate flex items-center gap-3 group mb-1 ${
                                    activeChatId === chat.id 
                                    ? 'bg-[#004a77] text-[#c2e7ff]' 
                                    : 'text-[#e3e3e3] hover:bg-[#333537]'
                                }`}
                            >
                                <span className={`icon-message-square text-sm ${activeChatId === chat.id ? 'text-[#c2e7ff]' : 'text-[#e3e3e3]'}`}></span>
                                <span className="truncate flex-1">{chat.title}</span>
                            </button>
                        ))
                    )}
                </div>

                {/* Footer / Location / User */}
                <div className="p-4 mt-auto">
                    <button onClick={onOpenHelp} className="w-full flex items-center gap-3 px-3 py-2 rounded-full hover:bg-[#333537] cursor-pointer transition-colors mb-2">
                        <span className="icon-circle-help text-[#c4c7c5]"></span>
                        <span className="text-sm text-[#e3e3e3]">Help</span>
                    </button>
                    <button onClick={onOpenActivity} className="w-full flex items-center gap-3 px-3 py-2 rounded-full hover:bg-[#333537] cursor-pointer transition-colors mb-2">
                         <span className="icon-history text-[#c4c7c5]"></span>
                        <span className="text-sm text-[#e3e3e3]">Activity</span>
                    </button>
                    <button onClick={onOpenSettings} className="w-full flex items-center gap-3 px-3 py-2 rounded-full hover:bg-[#333537] cursor-pointer transition-colors">
                        <span className="icon-settings text-[#c4c7c5]"></span>
                        <span className="text-sm text-[#e3e3e3]">Settings</span>
                    </button>
                    
                    <div className="mt-4 pt-4 border-t border-[#444746] flex items-center justify-between text-[10px] text-[#8e918f] px-2">
                        <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            InfinityX
                        </span>
                         <span>By Kanishk Singhal</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}