
import React, { useState, useEffect } from 'react';

const SplashScreen = ({ onFinished }: { onFinished: () => void }) => {
    const [phase, setPhase] = useState(0);

    useEffect(() => {
        const timers = [
            setTimeout(() => setPhase(1), 500),    // Fade in "A Fictional Company Presents"
            setTimeout(() => setPhase(2), 3500),   // Fade out
            setTimeout(() => setPhase(3), 4500),   // Fade in "Project Nyx"
            setTimeout(() => setPhase(4), 8000),   // Glitch effect on title
            setTimeout(() => setPhase(5), 9000),   // Fade out everything
            setTimeout(onFinished, 10000),         // Transition to menu
        ];

        return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const getOpacity = (showPhase: number, hidePhase: number) => {
        if (phase >= showPhase && phase < hidePhase) return 'opacity-100';
        return 'opacity-0';
    };

    return (
        <div className="fixed inset-0 bg-black flex items-center justify-center transition-opacity duration-1000" style={{ opacity: phase < 5 ? 1 : 0 }}>
            <div className="text-center">
                <p className={`text-gray-400 text-lg transition-opacity duration-1000 ${getOpacity(1, 2)}`}>
                    Une Expérience d'Horreur Propulsée par Gemini
                </p>
                <h1 className={`text-white text-5xl md:text-7xl font-bold transition-opacity duration-1000 ${getOpacity(3, 5)} ${phase === 4 ? 'glitch' : ''}`}>
                    PROJET <span className="text-red-600">NYX</span>
                </h1>
            </div>
        </div>
    );
};

export default SplashScreen;