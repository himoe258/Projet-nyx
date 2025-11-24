
import React from 'react';

const SCARY_MESSAGES = [
    "PARTEZ",
    "ÇA VOUS VOIT",
    "DERRIÈRE VOUS",
    "VOUS N'ÊTES PAS SEUL",
    "RÉVEILLEZ-VOUS",
    "C'EST À L'INTÉRIEUR",
];

const Jumpscare = ({ onFinish }: { onFinish: () => void }) => {
    const [message, setMessage] = React.useState('');

    React.useEffect(() => {
        setMessage(SCARY_MESSAGES[Math.floor(Math.random() * SCARY_MESSAGES.length)]);
        
        const timer = setTimeout(() => {
            onFinish();
        }, 800);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center animate-pulse">
            <div className="text-center">
                 <img 
                    src={`https://picsum.photos/seed/${message}/800/600?grayscale&blur=2`}
                    alt="Une image terrifiante et déformée flashe à l'écran"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <h1 className="text-7xl md:text-9xl font-bold text-red-600 glitch-2 relative">
                    {message}
                </h1>
            </div>
        </div>
    );
};

export default Jumpscare;