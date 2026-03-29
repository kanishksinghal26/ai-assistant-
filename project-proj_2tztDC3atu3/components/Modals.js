function Modal({ isOpen, onClose, title, children, maxWidth = "max-w-md" }) {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className={`bg-[#1e1f20] w-full ${maxWidth} rounded-2xl border border-[#333] shadow-2xl flex flex-col max-h-[90vh]`}>
                <div className="flex justify-between items-center p-4 border-b border-[#333]">
                    <h3 className="text-lg font-medium text-[#e3e3e3]">{title}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-[#333537] rounded-full text-[#c4c7c5]">
                        <span className="icon-x text-xl"></span>
                    </button>
                </div>
                <div className="p-4 overflow-y-auto text-[#e3e3e3] text-sm leading-6 flex-1">
                    {children}
                </div>
            </div>
        </div>
    );
}

function CodePreviewModal({ isOpen, onClose, code, title = "Preview" }) {
    if (!isOpen) return null;
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-4xl">
            <div className="w-full h-[60vh] bg-white rounded-lg overflow-hidden">
                <iframe 
                    srcDoc={code}
                    className="w-full h-full border-0"
                    title="Code Preview"
                    sandbox="allow-scripts allow-modals allow-forms allow-popups"
                ></iframe>
            </div>
            <div className="mt-4 flex justify-end">
                <button 
                    onClick={() => {
                        const blob = new Blob([code], { type: 'text/html' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'project.html';
                        a.click();
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-[#4da6ff] text-black rounded-full font-medium hover:bg-[#8ab4f8] transition-colors"
                >
                    <span className="icon-download text-lg"></span>
                    Download HTML
                </button>
            </div>
        </Modal>
    );
}

function HelpModal({ isOpen, onClose }) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Help & Support">
            <div className="space-y-4">
                <p>Welcome to <strong>InfinityX</strong>. Here are some things you can do:</p>
                <ul className="list-disc pl-5 space-y-2 text-[#c4c7c5]">
                    <li><strong>Ask Questions:</strong> General knowledge, math, or logic.</li>
                    <li><strong>Generate Images:</strong> Type "generate an image of a cat" or use Image mode.</li>
                    <li><strong>Coding & Artifacts:</strong> Try commands like:
                        <ul className="list-circle pl-4 mt-1 text-[#8e918f]">
                            <li>"Open calculator"</li>
                            <li>"Make a snake game"</li>
                            <li>"Create a login page"</li>
                        </ul>
                    </li>
                </ul>
                <div className="bg-[#2c2c2c] p-3 rounded-lg mt-4">
                    <p className="text-xs text-[#8e918f]">Need human support? Contact Team HR.</p>
                </div>
            </div>
        </Modal>
    );
}

function ActivityModal({ isOpen, onClose }) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="My Activity">
            <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-16 h-16 bg-[#333537] rounded-full flex items-center justify-center mb-4">
                    <span className="icon-history text-2xl text-[#c4c7c5]"></span>
                </div>
                <p className="text-[#e3e3e3] font-medium">Activity Tracking Enabled</p>
                <p className="text-[#8e918f] text-xs mt-2">Your recent chats are saved to your local device history.</p>
            </div>
        </Modal>
    );
}

function SettingsModal({ isOpen, onClose, onClearHistory }) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Settings">
            <div className="space-y-6">
                <div>
                    <label className="text-xs font-medium text-[#8e918f] uppercase tracking-wider">Appearance</label>
                    <div className="flex items-center justify-between mt-3">
                        <span>Dark Theme</span>
                        <div className="w-10 h-6 bg-[#4da6ff] rounded-full relative cursor-pointer">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                    </div>
                </div>
                
                <div>
                    <label className="text-xs font-medium text-[#8e918f] uppercase tracking-wider">Data</label>
                    <button 
                        onClick={onClearHistory}
                        className="w-full text-left mt-3 py-2 text-red-400 hover:text-red-300 flex items-center gap-2"
                    >
                        <span className="icon-trash-2"></span>
                        Clear all chat history
                    </button>
                </div>

                <div className="pt-4 border-t border-[#333]">
                    <p className="text-xs text-[#8e918f]">InfinityX v4.6 (Artifacts Beta)</p>
                    <p className="text-xs text-[#8e918f]">Build: 2026.3.26</p>
                </div>
            </div>
        </Modal>
    );
}