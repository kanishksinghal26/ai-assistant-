function MessageBubble({ message }) {
    const isAi = message.role === 'assistant';
    const logoUrl = "https://app.trickle.so/storage/public/images/usr_17a68f4758000001/966f2912-6bd0-4282-a3f4-d5cfc3718752.png";
    const [previewCode, setPreviewCode] = React.useState(null);
    
    // Advanced markdown parser for Images ![alt](url), Links [text](url), Bold **text**, and Code blocks ```html ... ```
    const renderContent = (text) => {
        // Split by code blocks first
        const parts = text.split(/(```[\s\S]*?```)/g);
        
        return parts.map((part, index) => {
            // Handle Code Block
            if (part.startsWith('```') && part.endsWith('```')) {
                const lines = part.split('\n');
                const lang = lines[0].replace('```', '').trim();
                const code = lines.slice(1, -1).join('\n');
                
                return (
                    <div key={index} className="my-4 rounded-lg overflow-hidden border border-[#333] bg-[#1a1a1a]">
                        <div className="flex justify-between items-center px-4 py-2 bg-[#2d2d2d] border-b border-[#333]">
                            <span className="text-xs text-[#c4c7c5] uppercase font-mono">{lang || 'CODE'}</span>
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => navigator.clipboard.writeText(code)}
                                    className="text-xs flex items-center gap-1 text-[#8e918f] hover:text-white transition-colors"
                                >
                                    <span className="icon-copy text-sm"></span> Copy
                                </button>
                                {(lang === 'html' || lang === 'html5') && (
                                    <button 
                                        onClick={() => setPreviewCode(code)}
                                        className="text-xs flex items-center gap-1 text-[#4da6ff] hover:text-[#8ab4f8] transition-colors"
                                    >
                                        <span className="icon-play text-sm"></span> Preview
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="p-4 overflow-x-auto">
                            <pre className="text-sm font-mono text-[#e3e3e3] whitespace-pre-wrap">{code}</pre>
                        </div>
                    </div>
                );
            }

            // Handle Normal Text (Image, Link, Bold)
            const lines = part.split('\n');
            return lines.map((line, lineIdx) => {
                // Check for Image Markdown
                const imgRegex = /!\[(.*?)\]\((.*?)\)/;
                const imgMatch = line.match(imgRegex);
                
                if (imgMatch) {
                    const altText = imgMatch[1] || 'Generated Image';
                    const url = imgMatch[2];
                    const isVideo = altText.toLowerCase().includes('video');
                    return <ImageWithFallback key={`${index}-${lineIdx}`} src={url} alt={altText} isVideo={isVideo} />;
                }

                // Handle Links
                const subParts = [];
                let lastIndex = 0;
                const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
                let match;

                while ((match = linkRegex.exec(line)) !== null) {
                    if (match.index > lastIndex) {
                        subParts.push(<span key={`text-${lastIndex}`}>{line.substring(lastIndex, match.index)}</span>);
                    }
                    subParts.push(
                        <a key={`link-${match.index}`} href={match[2]} target="_blank" rel="noopener noreferrer" className="text-[#4da6ff] hover:underline font-medium">
                            {match[1]}
                        </a>
                    );
                    lastIndex = linkRegex.lastIndex;
                }
                if (lastIndex < line.length) {
                    subParts.push(<span key={`text-end`}>{line.substring(lastIndex)}</span>);
                }

                // Process Bold
                const processBold = (nodes) => {
                    return nodes.map((node, nodeIdx) => {
                        if (typeof node === 'string' || (node.props && node.props.children && typeof node.props.children === 'string')) {
                            const content = typeof node === 'string' ? node : node.props.children;
                            if (typeof content !== 'string') return node;
                            
                            const boldParts = content.split(/(\*\*[^*]+\*\*)/g);
                            return (
                                <span key={`bold-wrapper-${nodeIdx}`}>
                                    {boldParts.map((part, partIdx) => {
                                        if (part.startsWith('**') && part.endsWith('**')) {
                                            return <strong key={partIdx} className="font-bold text-white">{part.slice(2, -2)}</strong>;
                                        }
                                        return part;
                                    })}
                                </span>
                            );
                        }
                        return node;
                    });
                };

                return (
                    <div key={`${index}-${lineIdx}`} className="min-h-[1.5em] mb-1">
                        {subParts.length > 0 ? processBold(subParts) : processBold([line])}
                    </div>
                );
            });
        });
    };

    return (
        <div 
            className={`flex w-full mb-8 ${isAi ? 'justify-start' : 'justify-end'}`}
            data-name="MessageBubble" 
            data-file="components/MessageBubble.js"
        >
            <CodePreviewModal 
                isOpen={!!previewCode} 
                onClose={() => setPreviewCode(null)} 
                code={previewCode} 
            />

            {/* AI Response Layout */}
            {isAi && (
                <div className="flex w-full max-w-4xl gap-4">
                    <div className="flex-shrink-0 mt-1">
                         <img 
                            src={logoUrl} 
                            alt="InfinityX Logo" 
                            className="w-8 h-8 rounded-full object-cover animate-pulse-slow"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-sm text-[#e3e3e3]">InfinityX</span>
                        </div>
                        <div className="markdown-content text-[#e3e3e3] text-[15px] leading-7 font-light">
                            {renderContent(message.content)}
                        </div>
                        <div className="flex gap-4 mt-4">
                            <button className="text-[#8e918f] hover:text-[#e3e3e3] transition-colors"><span className="icon-volume-2 text-lg"></span></button>
                            <button className="text-[#8e918f] hover:text-[#e3e3e3] transition-colors"><span className="icon-thumbs-up text-lg"></span></button>
                            <button className="text-[#8e918f] hover:text-[#e3e3e3] transition-colors"><span className="icon-copy text-lg"></span></button>
                        </div>
                    </div>
                </div>
            )}

            {/* User Message Layout */}
            {!isAi && (
                <div className="max-w-[80%] md:max-w-[70%]">
                     <div className="bg-[#2c2c2c] text-[#e3e3e3] px-5 py-3 rounded-[20px] rounded-tr-sm text-[15px] leading-6">
                        {message.content}
                    </div>
                </div>
            )}
        </div>
    );
}

function ImageWithFallback({ src, alt, isVideo }) {
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(false);
    const [currentSrc, setCurrentSrc] = React.useState(src);
    const [retryCount, setRetryCount] = React.useState(0);

    const handleRetry = () => {
        setLoading(true);
        setError(false);
        const separator = currentSrc.includes('?') ? '&' : '?';
        const newSrc = `${currentSrc}${separator}retry=${Date.now()}`;
        setCurrentSrc(newSrc);
        setRetryCount(prev => prev + 1);
    };

    return (
        <div className="my-3 rounded-lg overflow-hidden border border-[#333] relative bg-[#121212] min-h-[250px] flex items-center justify-center group">
            {loading && !error && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-[#121212] flex-col">
                    <div className="w-8 h-8 border-4 border-[#4da6ff] border-t-transparent rounded-full animate-spin mb-2"></div>
                    <span className="text-xs text-[#8e918f] animate-pulse">
                        {isVideo ? 'Rendering video scene...' : 'Creating high-res visual...'}
                    </span>
                </div>
            )}
            
            {error ? (
                <div className="flex flex-col items-center justify-center p-8 text-[#8e918f] w-full h-full bg-[#1a1a1a]">
                    <span className="icon-image-off text-3xl mb-3 text-red-400"></span>
                    <span className="text-sm font-medium mb-1">Generation failed</span>
                    <button onClick={handleRetry} className="px-4 py-2 bg-[#333] rounded-full text-xs hover:bg-[#444] text-white transition-all flex items-center gap-2 border border-[#444] mt-2">
                        <span className="icon-refresh-cw"></span> Retry
                    </button>
                </div>
            ) : (
                <>
                    <img 
                        src={currentSrc} 
                        alt={alt} 
                        className={`w-full h-auto object-cover transition-all duration-500 ${loading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`} 
                        onLoad={() => setLoading(false)} 
                        onError={() => { setLoading(false); setError(true); }} 
                    />
                    
                    {!loading && isVideo && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors cursor-pointer pointer-events-none">
                            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/40">
                                <span className="icon-play text-white text-3xl fill-white ml-1"></span>
                            </div>
                        </div>
                    )}

                    {!loading && (
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-end">
                            <button onClick={() => window.open(currentSrc, '_blank')} className="p-2 bg-black/50 hover:bg-black/70 rounded-full text-white backdrop-blur-sm">
                                <span className="icon-maximize-2 text-xs"></span>
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}