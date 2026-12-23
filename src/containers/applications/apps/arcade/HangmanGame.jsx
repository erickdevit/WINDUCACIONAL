import React, { useState } from "react";

export function HangmanGame({
  gameState,
  currentUserId,
  onGuessLetter,
  onGuessWord,
}) {
  const [attemptWordInput, setAttemptWordInput] = useState("");

  if (!gameState) {
    return (
      <div className="flex items-center justify-center p-8 text-slate-400">
        Carregando Jogo da Forca...
      </div>
    );
  }

  const {
    players = [],
    category,
    hint,
    guessedLetters = [],
    wrongGuesses = 0,
    maxWrongGuesses = 6,
    maskedWord = "",
    displayWord,
    currentTurn = 0,
    status,
  } = gameState;

  const activePlayer = players[currentTurn];
  const isMyTurn = activePlayer?.userId === currentUserId;
  const myPlayerObj = players.find((p) => p.userId === currentUserId);
  const isSpectator = !myPlayerObj;

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const handleWordSubmit = (e) => {
    e.preventDefault();
    if (!attemptWordInput.trim() || !isMyTurn) return;
    onGuessWord(attemptWordInput.trim());
    setAttemptWordInput("");
  };

  // Desenho dos 6 estágios da Forca em SVG
  const renderHangmanSvg = () => {
    return (
      <svg
        viewBox="0 0 120 140"
        role="img"
        aria-label={`${wrongGuesses} de ${maxWrongGuesses} erros`}
        className="hangmanFigure w-40 h-44 drop-shadow-lg"
      >
        <ellipse cx="60" cy="128" rx="34" ry="6" fill="rgba(15,23,42,0.45)" />
        <rect x="18" y="118" width="78" height="8" rx="3" fill="#64748b" />
        <rect x="34" y="16" width="8" height="104" rx="3" fill="#94a3b8" />
        <rect x="34" y="16" width="48" height="8" rx="3" fill="#94a3b8" />
        <rect x="74" y="16" width="6" height="18" rx="2" fill="#f59e0b" />

        {wrongGuesses >= 1 && (
          <g>
            <circle cx="77" cy="46" r="14" fill="#fb7185" />
            <circle cx="72" cy="44" r="2.2" fill="#1f2937" />
            <circle cx="82" cy="44" r="2.2" fill="#1f2937" />
            <path
              d={
                wrongGuesses >= 6
                  ? "M71 53 Q77 48 83 53"
                  : "M71 52 Q77 57 83 52"
              }
              fill="none"
              stroke="#1f2937"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {wrongGuesses >= 2 && (
          <rect x="71" y="60" width="12" height="28" rx="6" fill="#38bdf8" />
        )}

        {wrongGuesses >= 3 && (
          <path
            d="M71 66 C58 70, 52 80, 50 88"
            fill="none"
            stroke="#fb7185"
            strokeWidth="6"
            strokeLinecap="round"
          />
        )}

        {wrongGuesses >= 4 && (
          <path
            d="M83 66 C96 70, 102 80, 104 88"
            fill="none"
            stroke="#fb7185"
            strokeWidth="6"
            strokeLinecap="round"
          />
        )}

        {wrongGuesses >= 5 && (
          <path
            d="M74 86 C66 98, 60 108, 56 116"
            fill="none"
            stroke="#818cf8"
            strokeWidth="6"
            strokeLinecap="round"
          />
        )}

        {wrongGuesses >= 6 && (
          <path
            d="M80 86 C88 98, 94 108, 98 116"
            fill="none"
            stroke="#818cf8"
            strokeWidth="6"
            strokeLinecap="round"
          />
        )}
      </svg>
    );
  };

  return (
    <div
      className="hangmanGameContainer flex-grow flex flex-col justify-between p-4 bg-slate-950 text-white rounded-2xl border border-purple-500/30 shadow-2xl relative overflow-hidden"
      role="group"
      aria-label={`Forca. ${
        isMyTurn
          ? "Sua vez"
          : `Vez de ${activePlayer?.displayName || "jogador"}`
      }`}
    >
      {/* Centro: Forca SVG + Palavra Mascarada */}
      <div className="hangmanStage flex flex-col md:flex-row items-center justify-around my-3 gap-6 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
        <div className="hangmanHint">
          {category && <span>{category}</span>}
          {category && hint && <span aria-hidden="true"> · </span>}
          {hint}
        </div>
        <div className="flex justify-center items-center">
          {renderHangmanSvg()}
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="hangmanWord text-3xl md:text-4xl font-mono font-black tracking-widest text-amber-300 drop-shadow">
            {maskedWord.split("").map((char, i) =>
              char === " " ? (
                <span key={i} className="hangmanWordGap" aria-hidden="true" />
              ) : (
                <span
                  key={i}
                  className="hangmanWordLetter inline-block border-b-4 border-amber-400 text-center"
                >
                  {char}
                </span>
              )
            )}
          </div>

          {status === "FINISHED" && displayWord && (
            <div className="hangmanRevealedWord">{displayWord}</div>
          )}
        </div>
      </div>

      {/* Teclado Virtual A-Z */}
      {!isSpectator && status === "PLAYING" && (
        <div className="hangmanKeyboard flex flex-col items-center gap-3 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
          <div className="flex flex-wrap justify-center gap-1.5 max-w-xl">
            {alphabet.map((letter) => {
              const isUsed = guessedLetters.includes(letter);
              return (
                <button
                  key={letter}
                  disabled={!isMyTurn || isUsed}
                  onClick={() => onGuessLetter(letter)}
                  className={`w-8 h-9 rounded font-black text-sm transition-all shadow ${
                    isUsed
                      ? "bg-slate-800 text-slate-600 border border-slate-700 opacity-40 cursor-not-allowed"
                      : isMyTurn
                      ? "bg-purple-700 hover:bg-purple-600 text-white active:scale-90 border border-purple-400 cursor-pointer"
                      : "bg-slate-800 text-slate-400 border border-slate-700 opacity-60 cursor-not-allowed"
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          {/* Opção para Tentar Palavra Inteira */}
          {isMyTurn && (
            <form
              onSubmit={handleWordSubmit}
              className="hangmanGuessForm flex gap-2 mt-1 w-full max-w-md"
            >
              <input
                type="text"
                placeholder="Sabe a palavra inteira? Arrisque aqui..."
                value={attemptWordInput}
                onChange={(e) => setAttemptWordInput(e.target.value)}
                className="flex-grow px-3 py-1.5 bg-slate-950 border border-purple-500/40 rounded-lg text-xs text-white uppercase focus:outline-none focus:border-purple-400"
              />
              <button
                type="submit"
                disabled={!attemptWordInput.trim()}
                className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold rounded-lg text-xs"
              >
                🎯 Chutar Palavra
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
