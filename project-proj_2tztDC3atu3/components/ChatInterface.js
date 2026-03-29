function ChatInterface({ sidebarOpen, setSidebarOpen, messages, onSendMessage, isNewChat }) {
    const [inputValue, setInputValue] = React.useState('');
    const [isTyping, setIsTyping] = React.useState(false);
    const [attachment, setAttachment] = React.useState(null);
    const [genMode, setGenMode] = React.useState('text'); // 'text', 'image', 'video', 'code'
    
    const messagesEndRef = React.useRef(null);
    const inputRef = React.useRef(null);
    const fileInputRef = React.useRef(null);
    
    const logoUrl = "https://app.trickle.so/storage/public/images/usr_17a68f4758000001/966f2912-6bd0-4282-a3f4-d5cfc3718752.png";

    // Auto-scroll to bottom
    React.useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            const fakeUrl = URL.createObjectURL(file);
            setAttachment({
                name: file.name,
                type: file.type.startsWith('image/') ? 'image' : 'file',
                url: fakeUrl
            });
        }
        e.target.value = null;
    };

    const triggerFileUpload = (acceptType) => {
        if (fileInputRef.current) {
            fileInputRef.current.accept = acceptType || "*/*";
            fileInputRef.current.click();
        }
    };

    const handleProcessMessage = async (text, fileAttachment = null) => {
        if (!text.trim() && !fileAttachment) return;

        const currentMode = genMode;
        
        setInputValue('');
        setAttachment(null);
        setGenMode('text'); // Reset mode
        setIsTyping(true);

        // 1. Construct User Message
        let content = text;
        if (fileAttachment) {
            if (fileAttachment.type === 'image') {
                content = `![${fileAttachment.name}](${fileAttachment.url})\n\n${text}`;
            } else {
                content = `[Attached File: ${fileAttachment.name}]\n\n${text}`;
            }
        }
        
        const userMsg = {
            id: Date.now(),
            role: 'user',
            content: content.trim(),
            timestamp: new Date()
        };

        // Determine Chat Title
        let chatTitle = "New Chat";
        if (isNewChat) {
            chatTitle = text.slice(0, 30) || (currentMode === 'image' ? "Image Gen" : "New Chat");
        }

        onSendMessage(userMsg, chatTitle);

        // 2. Generate AI Response
        try {
            let responseText;
            if (fileAttachment) {
                 await new Promise(resolve => setTimeout(resolve, 1500));
                 if (fileAttachment.type === 'image') {
                     responseText = "That's a nice image! As an AI, I can currently see it, but I can't analyze its specific details deeply yet. It looks uploaded successfully though!";
                 } else {
                     responseText = `I received your file **${fileAttachment.name}**. What would you like me to do with it?`;
                 }
            } else {
                 if (typeof window.generateResponse === 'function') {
                    responseText = await window.generateResponse(text, messages, currentMode);
                 } else {
                    responseText = "System is initializing, please try again in a moment.";
                 }
            }
            
            const aiMsg = {
                id: Date.now() + 1,
                role: 'assistant',
                content: responseText,
                timestamp: new Date()
            };

            onSendMessage(aiMsg, chatTitle);
        } catch (error) {
            console.error(error);
            const errorMsg = {
                id: Date.now() + 1,
                role: 'assistant',
                content: "I apologize, but I encountered a connection issue. Please try asking again.",
                timestamp: new Date()
            };
            onSendMessage(errorMsg, chatTitle);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleProcessMessage(inputValue, attachment);
        }
    };

    return (
        <div className="flex-1 flex flex-col h-full relative bg-[var(--bg-dark)]" data-name="ChatInterface" data-file="components/ChatInterface.js">
            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileSelect} />

            {/* Mobile Header */}
            <header className="md:hidden flex items-center justify-between p-4 bg-[var(--bg-dark)] sticky top-0 z-40 border-b border-[#333]">
                <button onClick={() => setSidebarOpen(true)} className="text-[#e3e3e3]">
                    <span className="icon-menu text-xl"></span>
                </button>
                <div className="flex items-center gap-2">
                     <span className="font-medium text-[#e3e3e3]">InfinityX</span>
                     <img src={logoUrl} className="w-5 h-5 rounded-full" />
                </div>
                <div className="w-8"></div>
            </header>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto px-4 md:px-0 pt-4 scroll-smooth">
                {messages.length === 0 ? (
                    <WelcomeScreen onSuggestionClick={(prompt) => handleProcessMessage(prompt)} />
                ) : (
                    <div className="max-w-3xl mx-auto min-h-full pb-8 pt-4">
                        {messages.map((msg) => (
                            <MessageBubble key={msg.id} message={msg} />
                        ))}
                        
                        {isTyping && (
                            <div className="flex w-full justify-start mb-8 gap-4 px-4 md:px-0">
                                <div className="flex-shrink-0 mt-1">
                                    <img src={logoUrl} alt="InfinityX" className="w-8 h-8 rounded-full animate-spin-slow" />
                                </div>
                                <div className="flex items-center gap-1 mt-2">
                                    <div className="w-2 h-2 bg-[#e3e3e3] rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                                    <div className="w-2 h-2 bg-[#e3e3e3] rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                                    <div className="w-2 h-2 bg-[#e3e3e3] rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 md:pb-6 bg-[var(--bg-dark)]">
                <div className="max-w-3xl mx-auto">
                    {/* Mode Selectors */}
                    <div className="flex gap-2 mb-2 px-1 overflow-x-auto no-scrollbar">
                        <button onClick={() => setGenMode('text')} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${genMode === 'text' ? 'bg-[#2c2c2c] text-[#e3e3e3] border border-[#444]' : 'text-[#8e918f] hover:bg-[#1e1f20]'}`}>
                            <span className="icon-message-square text-sm"></span> Text
                        </button>
                        <button onClick={() => setGenMode('image')} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${genMode === 'image' ? 'bg-[#2daae1] text-white border border-[#2daae1]' : 'text-[#8e918f] hover:bg-[#1e1f20]'}`}>
                            <span className="icon-image text-sm"></span> Image
                        </button>
                        <button onClick={() => setGenMode('video')} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${genMode === 'video' ? 'bg-[#ff6b6b] text-white border border-[#ff6b6b]' : 'text-[#8e918f] hover:bg-[#1e1f20]'}`}>
                            <span className="icon-video text-sm"></span> Video
                        </button>
                        <button onClick={() => setGenMode('code')} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${genMode === 'code' ? 'bg-[#9d81f8] text-white border border-[#9d81f8]' : 'text-[#8e918f] hover:bg-[#1e1f20]'}`}>
                            <span className="icon-code text-sm"></span> Code
                        </button>
                    </div>

                    {/* Attachment Preview */}
                    {attachment && (
                        <div className="mb-2 inline-flex items-center gap-2 bg-[#2c2c2c] px-3 py-1.5 rounded-lg border border-[#333]">
                            {attachment.type === 'image' ? (
                                <span className="icon-image text-blue-400"></span>
                            ) : (
                                <span className="icon-file text-gray-400"></span>
                            )}
                            <span className="text-sm text-[#e3e3e3] truncate max-w-[200px]">{attachment.name}</span>
                            <button onClick={() => setAttachment(null)} className="ml-2 text-gray-500 hover:text-white"><span className="icon-x"></span></button>
                        </div>
                    )}

                    <div className="relative bg-[#1e1f20] rounded-[28px] flex items-end p-2 transition-colors focus-within:bg-[#333537]">
                        <button onClick={() => triggerFileUpload("*/*")} className="p-3 text-[#c4c7c5] hover:text-[#e3e3e3] rounded-full transition-colors mb-1 ml-1" title="Attach file">
                            <span className="icon-plus text-xl"></span>
                        </button>
                        
                        <textarea
                            ref={inputRef}
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={
                                genMode === 'image' ? "Describe the image you want to generate..." :
                                genMode === 'video' ? "Describe the video scene..." :
                                genMode === 'code' ? "Describe the website or game you want to build..." :
                                attachment ? "Add a caption..." : 
                                "Enter a prompt here"
                            }
                            className="w-full bg-transparent text-[#e3e3e3] placeholder-[#8e918f] text-[16px] max-h-32 py-4 px-2 focus:outline-none resize-none overflow-y-auto"
                            rows={1}
                            style={{ height: '56px' }}
                            onInput={(e) => {
                                e.target.style.height = 'auto';
                                e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px';
                            }}
                        />

                        <button 
                            onClick={() => handleProcessMessage(inputValue, attachment)}
                            disabled={(!inputValue.trim() && !attachment) || isTyping}
                            className={`p-3 rounded-full mb-1 mr-1 transition-all duration-200 ${
                                (inputValue.trim() || attachment)
                                ? 'bg-[#e3e3e3] text-black hover:bg-white' 
                                : 'text-[#8e918f] cursor-not-allowed'
                            }`}
                        >
                            <span className="icon-send-horizontal text-xl"></span>
                        </button>
                    </div>
                    
                    <div className="text-center mt-3 flex justify-center items-center gap-1">
                         <p className="text-[11px] text-[#8e918f]">
                            InfinityX may display inaccurate info, including about people, so double-check its responses. 
                            <span className="underline cursor-pointer">Your privacy & InfinityX Apps</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}