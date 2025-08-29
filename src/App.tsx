import React, { useState } from 'react';
import { Gift, RotateCw } from 'lucide-react';

const prizes = [
  { name: 'BOLSA', color: '#22C55E' },
  { name: 'SQUEEZE', color: '#FFFFFF' },
  { name: 'CANETA', color: '#22C55E' },
  { name: 'CHAVEIRO', color: '#FFFFFF' },
  { name: 'TOTE BAG', color: '#22C55E' }
];

function App() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setWinner(null);

    // Generate random rotation (at least 5 full turns + random angle)
    const minSpins = 5;
    const maxSpins = 8;
    const randomSpins = Math.random() * (maxSpins - minSpins) + minSpins;
    const randomAngle = Math.random() * 360;
    const totalRotation = rotation + (randomSpins * 360) + randomAngle;

    setRotation(totalRotation);

    // Calculate winner after animation
    setTimeout(() => {
      const normalizedAngle = (360 - (totalRotation % 360)) % 360;
      const segmentAngle = 360 / prizes.length;
      const winnerIndex = Math.floor(normalizedAngle / segmentAngle);
      setWinner(prizes[winnerIndex].name);
      setIsSpinning(false);
    }, 3000);
  };

  const segmentAngle = 360 / prizes.length;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-wider">
          <span className="text-green-500">RENOV</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-medium">
          Gire a roleta e ganhe prêmios incríveis!
        </p>
      </div>

      <div className="relative mb-8">
        {/* Pointer at top */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-20">
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-white"></div>
        </div>

        {/* Wheel Container */}
        <div className="relative w-80 h-80 md:w-96 md:h-96">
          {/* Wheel */}
          <div 
            className="relative w-full h-full rounded-full overflow-hidden shadow-2xl transition-transform duration-[3000ms] ease-out"
            style={{ 
              transform: `rotate(${rotation}deg)`,
              transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)'
            }}
          >
            {prizes.map((prize, index) => {
              const startAngle = index * segmentAngle;
              const endAngle = (index + 1) * segmentAngle;
              const midAngle = (startAngle + endAngle) / 2;
              
              // Create SVG path for each segment
              const startX = 50 + 45 * Math.cos((startAngle - 90) * Math.PI / 180);
              const startY = 50 + 45 * Math.sin((startAngle - 90) * Math.PI / 180);
              const endX = 50 + 45 * Math.cos((endAngle - 90) * Math.PI / 180);
              const endY = 50 + 45 * Math.sin((endAngle - 90) * Math.PI / 180);
              
              const largeArcFlag = segmentAngle > 180 ? 1 : 0;
              const pathData = `M 50 50 L ${startX} ${startY} A 45 45 0 ${largeArcFlag} 1 ${endX} ${endY} Z`;

              return (
                <div key={index} className="absolute inset-0">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <path
                      d={pathData}
                      fill={prize.color}
                      stroke="#000"
                      strokeWidth="0.5"
                    />
                  </svg>
                  
                  {/* Text */}
                  <div 
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `rotate(${midAngle}deg)`,
                      transformOrigin: '50% 50%'
                    }}
                  >
                    <span 
                      className={`text-xs md:text-sm font-bold transform -translate-y-4 ${
                        prize.color === '#FFFFFF' ? 'text-gray-800' : 'text-white'
                      }`}
                      style={{
                        transform: `translateY(-120px) ${midAngle > 90 && midAngle < 270 ? 'rotate(180deg)' : ''}`
                      }}
                    >
                      {prize.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center circle with gift icon */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-lg z-10">
            <Gift className="w-8 h-8 md:w-10 md:h-10 text-green-500" />
          </div>
        </div>
      </div>

      {/* Result Display */}
      {winner && (
        <div className="mb-6 text-center animate-bounce">
          <p className="text-2xl md:text-3xl font-bold text-green-400">
            Parabéns! Você ganhou:
          </p>
          <p className="text-3xl md:text-4xl font-bold text-white mt-2">
            {winner}
          </p>
        </div>
      )}

      {/* Spin Button */}
      <button
        onClick={spinWheel}
        disabled={isSpinning}
        className={`
          flex items-center gap-3 px-8 py-4 rounded-full text-xl font-bold transition-all duration-200
          ${isSpinning 
            ? 'bg-gray-600 cursor-not-allowed' 
            : 'bg-green-500 hover:bg-green-600 hover:scale-105 active:scale-95 cursor-pointer'
          }
          shadow-lg hover:shadow-xl
        `}
      >
        <RotateCw className={`w-6 h-6 ${isSpinning ? 'animate-spin' : ''}`} />
        {isSpinning ? 'GIRANDO...' : 'GIRAR ROLETA'}
      </button>

      {/* Instructions */}
      {!winner && !isSpinning && (
        <p className="mt-6 text-gray-400 text-center max-w-md">
          Clique no botão para girar a roleta e descobrir qual prêmio incrível você vai ganhar!
        </p>
      )}
    </div>
  );
}

export default App;