function WelcomeScreen({ onSuggestionClick }) {
    const logoUrl = "https://app.trickle.so/storage/public/images/usr_17a68f4758000001/966f2912-6bd0-4282-a3f4-d5cfc3718752.png";

    const suggestions = [
        {
            icon: 'icon-code',
            text: 'Write a Python script for a Snake game',
            category: 'Coding'
        },
        {
            icon: 'icon-image',
            text: 'Generate an image of a futuristic Indian city',
            category: 'Creative'
        },
        {
            icon: 'icon-plane',
            text: 'Plan a 3-day trip to Rajasthan',
            category: 'Travel'
        },
        {
            icon: 'icon-layout',
            text: 'Design a landing page for a startup',
            category: 'Web Design'
        }
    ];

    return (
        <div className="flex flex-col h-full max-w-4xl mx-auto px-4 md:px-8 py-10" data-name="WelcomeScreen" data-file="components/WelcomeScreen.js">
            <div className="flex-1 flex flex-col justify-center mb-8">
                {/* Logo Section */}
                <div className="mb-6 flex justify-center">
                    <div className="bg-[#1e1f20] p-4 rounded-2xl border border-[#333] shadow-lg">
                        <img 
                            src={logoUrl} 
                            className="w-16 h-16 object-contain" 
                            alt="InfinityX Logo"
                        />
                    </div>
                </div>

                <div className="mb-8">
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#4da6ff] via-[#9d81f8] to-[#ff6b6b] bg-clip-text text-transparent mb-2 py-2">
                        Hello, User
                    </h1>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#444746]">
                        How can I help you today?
                    </h2>
                </div>
                
                <div className="mb-8">
                     <div className="inline-flex items-center gap-2 bg-[#1e1f20] rounded-full pr-4 py-1 pl-1 border border-[#333]">
                         <span className="w-2 h-2 rounded-full bg-green-500 ml-2"></span>
                         <span className="text-xs text-[#c4c7c5] font-medium">InfinityX by Kanishk Singhal with his team of HR</span>
                     </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {suggestions.map((item, index) => (
                        <div 
                            key={index}
                            onClick={() => onSuggestionClick(item.text)}
                            className="card bg-[#1e1f20] hover:bg-[#2d2e2f] border-none rounded-xl p-4 h-48 cursor-pointer transition-all relative group"
                        >
                            <div className="text-[var(--text-primary)] font-medium text-sm leading-6 pr-4">
                                {item.text}
                            </div>
                            <div className="absolute bottom-4 right-4 bg-[#000] p-2 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
                                <span className={`${item.icon} text-lg`}></span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}