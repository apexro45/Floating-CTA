function FloatingCTA_v3() {
  try {
    const [isExpanded, setIsExpanded] = React.useState(false);
    const [showMessage, setShowMessage] = React.useState(true);
    const [position, setPosition] = React.useState({ x: window.innerWidth - 100, y: window.innerHeight - 120 });
    const [isDragging, setIsDragging] = React.useState(false);
    const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 });

    const handleMouseDown = (e) => {
      if (e.button !== 0) return;
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    React.useEffect(() => {
      if (isDragging) {
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
          window.removeEventListener('mousemove', handleMouseMove);
          window.removeEventListener('mouseup', handleMouseUp);
        };
      }
    }, [isDragging, dragStart]);

    const ctaActions = [
      {
        id: 1,
        icon: 'form-input',
        title: 'Register Now',
        description: 'Fill out the registration form',
        color: 'bg-[var(--primary-color)]',
        action: () => window.location.href = 'register.html'
      },
      {
        id: 2,
        icon: 'download',
        title: 'Download Guide',
        description: 'Get the complete webinar guide',
        color: 'bg-purple-500',
        action: () => alert('Download started!')
      },
      {
        id: 3,
        icon: 'message-circle',
        title: 'Chat on WhatsApp',
        description: 'Ask questions instantly',
        color: 'bg-[var(--accent-color)]',
        action: () => window.open('https://wa.me/1234567890?text=Hi! I want to know more', '_blank')
      }
    ];

    return (
      <div 
        className="fixed z-50" 
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
        data-name="floating-cta-v3" 
        data-file="components/FloatingCTA_v3.js"
      >
        {showMessage && !isExpanded && (
          <div className="absolute bottom-32 right-0 bg-white rounded-2xl shadow-xl p-4 max-w-[200px] animate-bounce">
            <button 
              onClick={() => setShowMessage(false)}
              className="absolute -top-2 -right-2 bg-gray-200 rounded-full w-6 h-6 flex items-center justify-center hover:bg-gray-300 transition"
            >
              <div className="icon-x text-xs text-gray-600"></div>
            </button>
            <p className="text-sm font-semibold text-[var(--text-dark)]">
              🎯 Take action now!
            </p>
          </div>
        )}

        <div className="relative">
          <div 
            className="relative w-20 h-20 floating-bounce"
            onMouseDown={handleMouseDown}
            onClick={() => !isDragging && setIsExpanded(!isExpanded)}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          >
            <div 
              className="absolute inset-0 bg-gradient-to-br from-white via-[var(--secondary-color)] to-[var(--primary-color)] shadow-2xl gradient-shift" 
              style={{
                backgroundSize: '200% 200%',
                animation: 'blob-morph 8s ease-in-out infinite, gradient-shift 3s ease infinite',
                borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%'
              }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="icon-zap text-3xl text-[var(--primary-color)]"></div>
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full animate-pulse flex items-center justify-center">
              <span className="text-white text-xs font-bold">{ctaActions.length}</span>
            </div>
          </div>

          {isExpanded && (
            <div className="absolute bottom-24 right-0 bg-white rounded-2xl shadow-2xl p-5 w-72 max-h-[70vh] overflow-y-auto">
              <div className="text-center mb-4">
                <h3 className="font-bold text-lg text-[var(--text-dark)] mb-1">
                  Quick Actions
                </h3>
                <p className="text-sm text-[var(--text-light)]">
                  Choose an option below
                </p>
              </div>

              <div className="space-y-3">
                {ctaActions.map((cta) => (
                  <button
                    key={cta.id}
                    onClick={cta.action}
                    className={`w-full ${cta.color} text-white font-semibold py-3 px-4 rounded-xl flex items-start gap-3 hover:opacity-90 transition`}
                  >
                    <div className={`icon-${cta.icon} text-xl flex-shrink-0 mt-0.5`}></div>
                    <div className="text-left flex-1">
                      <div className="font-bold text-sm">{cta.title}</div>
                      <div className="text-xs opacity-90">{cta.description}</div>
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setIsExpanded(false)}
                className="w-full mt-3 text-[var(--text-light)] text-sm py-2 hover:text-[var(--text-dark)] transition"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('FloatingCTA_v3 component error:', error);
    return null;
  }
}