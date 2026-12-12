import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { Icon } from "../../../../utils/general";
import {
  areTypingCharactersEquivalent,
  normalizeTypingInputValue,
  resolveDeadKeyMarkFromEvent,
} from "../typingInput";
import { countTypingWords } from "../assets/typingLongTexts";

const MIN_FONT_SIZE = 15;
const MAX_FONT_SIZE = 24;
const DEFAULT_FONT_SIZE = 18;

export const computeAutoScrollTop = ({
  cursorTop,
  containerTop,
  containerHeight,
  currentScrollTop,
  scrollHeight,
}) => {
  if (!containerHeight || containerHeight <= 0) return null;
  const maxScrollTop = Math.max(0, (scrollHeight || 0) - containerHeight);
  const cursorOffsetInScroll = cursorTop - containerTop + currentScrollTop;

  const upperComfortBand = currentScrollTop + containerHeight * 0.22;
  const lowerComfortBand = currentScrollTop + containerHeight * 0.44;

  if (
    cursorOffsetInScroll >= upperComfortBand &&
    cursorOffsetInScroll <= lowerComfortBand
  ) {
    return null;
  }

  const desiredTop = Math.max(
    0,
    Math.min(maxScrollTop, Math.round(cursorOffsetInScroll - containerHeight * 0.34))
  );

  if (Math.abs(desiredTop - currentScrollTop) < 4) {
    return null;
  }

  return desiredTop;
};

const formatElapsedTime = (ms) => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes > 0) {
    return `${minutes}m ${seconds.toString().padStart(2, "0")}s`;
  }
  return `${seconds}s`;
};

const calculateFinalMetrics = (
  typedValue,
  referenceText,
  totalKeystrokes,
  totalErrors,
  elapsedMs
) => {
  const timeMins = Math.max(0.01, elapsedMs / 60000);
  let uncorrectedErrors = 0;
  for (let i = 0; i < typedValue.length; i++) {
    if (!areTypingCharactersEquivalent(typedValue[i], referenceText[i])) {
      uncorrectedErrors++;
    }
  }
  const grossWpm = typedValue.length / 5 / timeMins;
  const netWpm = Math.max(
    0,
    Math.round(grossWpm - uncorrectedErrors / timeMins)
  );
  const accuracy =
    totalKeystrokes === 0
      ? 100
      : Math.max(
          0,
          Math.floor(((totalKeystrokes - totalErrors) / totalKeystrokes) * 100)
        );
  return {
    wpm: netWpm,
    accuracy,
    uncorrectedErrors,
  };
};

const buildParagraphRanges = (text) => {
  const paragraphs = String(text || "").split("\n");
  const ranges = [];
  let cursor = 0;

  paragraphs.forEach((paragraphText, index) => {
    const start = cursor;
    const end = start + paragraphText.length;
    const hasNewline = index < paragraphs.length - 1;
    ranges.push({
      index,
      text: paragraphText,
      start,
      end,
      newlineIndex: hasNewline ? end : null,
    });
    cursor = hasNewline ? end + 1 : end;
  });

  return ranges;
};

const RULER_MARKS = Array.from({ length: 17 }, (_, i) => i);

export const TypingWordSheet = ({
  textItem,
  onBack,
  onNextText,
  hasNextText = false,
  onComplete,
}) => {
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [finished, setFinished] = useState(false);
  const [focusLost, setFocusLost] = useState(false);
  const [fontSize, setFontSize] = useState(DEFAULT_FONT_SIZE);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [totalErrors, setTotalErrors] = useState(0);
  const [resultSummary, setResultSummary] = useState(null);

  const inputRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const activeCursorRef = useRef(null);
  const pendingDeadKeyRef = useRef("");

  const referenceText = textItem?.text || "";
  const paragraphRanges = useMemo(
    () => buildParagraphRanges(referenceText),
    [referenceText]
  );

  const focusInput = useCallback(() => {
    setFocusLost(false);
    const el = inputRef.current;
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (_) {
      el.focus();
    }
  }, []);

  const resetPractice = useCallback(() => {
    pendingDeadKeyRef.current = "";
    setUserInput("");
    setStartTime(null);
    setFinished(false);
    setFocusLost(false);
    setTotalKeystrokes(0);
    setTotalErrors(0);
    setResultSummary(null);

    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      if (typeof container.scrollTo === "function") {
        container.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        container.scrollTop = 0;
      }
    }

    requestAnimationFrame(() => {
      focusInput();
    });
  }, [focusInput]);

  useEffect(() => {
    resetPractice();
  }, [textItem?.id, resetPractice]);

  useLayoutEffect(() => {
    const container = scrollContainerRef.current;
    const cursorEl = activeCursorRef.current;
    if (!container || !cursorEl || finished) return;

    const containerRect = container.getBoundingClientRect();
    const cursorRect = cursorEl.getBoundingClientRect();

    const nextScrollTop = computeAutoScrollTop({
      cursorTop: cursorRect.top,
      containerTop: containerRect.top,
      containerHeight: containerRect.height || container.clientHeight,
      currentScrollTop: container.scrollTop,
      scrollHeight: container.scrollHeight,
    });

    if (nextScrollTop === null) return;

    if (typeof container.scrollTo === "function") {
      container.scrollTo({ top: nextScrollTop, behavior: "smooth" });
    } else {
      container.scrollTop = nextScrollTop;
    }
  }, [userInput.length, fontSize, textItem?.id, finished]);

  const registerDeadKeyMark = (event) => {
    const mark = resolveDeadKeyMarkFromEvent(event);
    if (!mark) return;
    pendingDeadKeyRef.current = mark;
  };

  const handleKeyDown = (event) => {
    if (
      event.key === "Tab" ||
      event.key === "ArrowLeft" ||
      event.key === "ArrowRight" ||
      event.key === "ArrowUp" ||
      event.key === "ArrowDown" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      return;
    }
    registerDeadKeyMark(event);
  };

  const handleInputChange = (event) => {
    if (finished || !referenceText) return;

    const rawNext = String(event.target.value || "").replace(/\r\n?/g, "\n");

    const normalizedInput = normalizeTypingInputValue({
      nextValue: rawNext,
      previousValue: userInput,
      pendingMark: pendingDeadKeyRef.current,
      referenceText,
    });

    pendingDeadKeyRef.current = normalizedInput.pendingMark;

    if (normalizedInput.ignored) {
      event.target.value = userInput;
      return;
    }

    const nextValue = normalizedInput.value.slice(0, referenceText.length);
    const effectiveStartTime =
      startTime || (nextValue.length > 0 ? Date.now() : null);

    if (!startTime && effectiveStartTime) {
      setStartTime(effectiveStartTime);
    }

    let nextKeystrokes = totalKeystrokes;
    let nextErrors = totalErrors;

    if (nextValue.length > userInput.length) {
      const addedChars = nextValue.slice(userInput.length);
      for (let i = 0; i < addedChars.length; i++) {
        const charIndex = userInput.length + i;
        if (
          !areTypingCharactersEquivalent(addedChars[i], referenceText[charIndex])
        ) {
          nextErrors += 1;
        }
      }
      nextKeystrokes += addedChars.length;
      setTotalKeystrokes(nextKeystrokes);
      setTotalErrors(nextErrors);
    }

    setUserInput(nextValue);

    if (nextValue.length === referenceText.length) {
      const elapsedMs = effectiveStartTime ? Date.now() - effectiveStartTime : 0;
      const metrics = calculateFinalMetrics(
        nextValue,
        referenceText,
        nextKeystrokes,
        nextErrors,
        elapsedMs
      );
      const summary = {
        ...metrics,
        elapsedMs,
        wordCount: textItem.wordCount || countTypingWords(referenceText),
        completedAt: new Date().toISOString(),
      };
      setFinished(true);
      setResultSummary(summary);
      if (typeof onComplete === "function") {
        onComplete(textItem.id, summary);
      }
    }
  };

  const typedWordsCount = useMemo(
    () => countTypingWords(userInput),
    [userInput]
  );

  const progressPercent = referenceText.length
    ? Math.min(100, Math.round((userInput.length / referenceText.length) * 100))
    : 0;

  const activeParagraphNumber = useMemo(() => {
    const pos = userInput.length;
    const found = paragraphRanges.find(
      (range) =>
        pos >= range.start &&
        pos <= (range.newlineIndex !== null ? range.newlineIndex : range.end)
    );
    return found ? found.index + 1 : paragraphRanges.length;
  }, [paragraphRanges, userInput.length]);

  const zoomPercent = Math.round((fontSize / DEFAULT_FONT_SIZE) * 100);

  if (!textItem) return null;

  return (
    <div
      className="typingWordWorkspace absolute inset-0 flex flex-col overflow-hidden"
      data-testid="typing-word-workspace"
    >
      <textarea
        ref={inputRef}
        className="typingWordHiddenInput"
        aria-label={`Área de digitação do texto ${textItem.title}`}
        value={userInput}
        onBlur={() => {
          if (!finished) setFocusLost(true);
        }}
        onBeforeInput={registerDeadKeyMark}
        onKeyDown={handleKeyDown}
        onChange={handleInputChange}
        onPaste={(event) => event.preventDefault()}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        autoFocus
      />

      <div className="typingWordTopBar">
        <div className="typingWordTopBarLeft">
          <button
            type="button"
            onClick={onBack}
            className="typingWordBarBtn"
            title="Voltar à lista de textos"
          >
            <Icon fafa="faArrowLeft" width={12} />
            <span>Textos</span>
          </button>
          <span className="typingWordDocDivider" aria-hidden="true" />
          <div className="typingWordDocTitle" title={textItem.title}>
            <span className="typingWordDocBadge" aria-hidden="true">
              W
            </span>
            <span className="truncate">{textItem.title}.docx</span>
          </div>
        </div>

        <div className="typingWordTopBarRight">
          <div
            className="typingWordZoomGroup"
            role="group"
            aria-label="Ajuste de tamanho do texto"
          >
            <button
              type="button"
              onClick={() =>
                setFontSize((prev) => Math.max(MIN_FONT_SIZE, prev - 1))
              }
              disabled={fontSize <= MIN_FONT_SIZE}
              className="typingWordZoomBtn"
              title="Diminuir fonte"
              aria-label="Diminuir fonte"
            >
              A-
            </button>
            <span className="typingWordZoomValue">{zoomPercent}%</span>
            <button
              type="button"
              onClick={() =>
                setFontSize((prev) => Math.min(MAX_FONT_SIZE, prev + 1))
              }
              disabled={fontSize >= MAX_FONT_SIZE}
              className="typingWordZoomBtn"
              title="Aumentar fonte"
              aria-label="Aumentar fonte"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={resetPractice}
            className="typingWordBarBtn"
            title="Reiniciar texto"
          >
            <Icon fafa="faRedo" width={11} />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      <div className="typingWordRulerStrip" aria-hidden="true">
        <div className="typingWordRulerTrack">
          {RULER_MARKS.map((mark) => (
            <div key={mark} className="typingWordRulerCm">
              <span className="typingWordRulerTick" />
              {mark > 0 && mark < 16 && (
                <span className="typingWordRulerNum">{mark}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="typingWordScrollViewport"
        data-testid="typing-word-scroll-viewport"
        onClick={focusInput}
      >
        <article
          className="typingWordPage"
          aria-label={`Folha de digitação: ${textItem.title}`}
        >
          <header className="typingWordPageHeader">
            <span className="typingWordPageMeta">
              {textItem.category} · {textItem.level}
            </span>
            <h1 className="typingWordPageTitle">{textItem.title}</h1>
            <p className="typingWordPageSubtitle">{textItem.subtitle}</p>
          </header>

          <div
            className="typingWordPageBody"
            style={{ fontSize: `${fontSize}px` }}
          >
            {paragraphRanges.map((paragraph) => (
              <p key={paragraph.index} className="typingWordParagraph">
                {paragraph.text.split("").map((char, offset) => {
                  const index = paragraph.start + offset;
                  const typedChar = userInput[index];
                  const isCurrent = index === userInput.length && !finished;
                  const isTyped = typedChar != null;
                  const isCorrect =
                    isTyped && areTypingCharactersEquivalent(typedChar, char);
                  const isWrong = isTyped && !isCorrect;

                  let charClass = "typingWordChar";
                  if (isWrong) {
                    charClass +=
                      char === " " ? " isWrong isWrongSpace" : " isWrong";
                  } else if (isCorrect) {
                    charClass += " isTyped";
                  } else {
                    charClass += " isPending";
                  }

                  return (
                    <React.Fragment key={index}>
                      {isCurrent && (
                        <span
                          ref={activeCursorRef}
                          className={`typingWordCaret ${
                            focusLost ? "isPaused" : ""
                          }`}
                          data-testid="typing-word-cursor"
                          aria-hidden="true"
                        />
                      )}
                      <span className={charClass}>{char}</span>
                    </React.Fragment>
                  );
                })}

                {paragraph.newlineIndex !== null &&
                  (() => {
                    const nlIndex = paragraph.newlineIndex;
                    const typedNewline = userInput[nlIndex];
                    const isCurrentNl = nlIndex === userInput.length && !finished;
                    const isTypedNl = typedNewline != null;
                    const isCorrectNl = isTypedNl && typedNewline === "\n";
                    const isWrongNl = isTypedNl && !isCorrectNl;

                    let nlClass = "typingWordEnterMark";
                    if (isCurrentNl) nlClass += " isCurrent";
                    else if (isWrongNl) nlClass += " isWrong";
                    else if (isCorrectNl) nlClass += " isTyped";

                    return (
                      <React.Fragment key={`nl-${nlIndex}`}>
                        {isCurrentNl && (
                          <span
                            ref={activeCursorRef}
                            className={`typingWordCaret ${
                              focusLost ? "isPaused" : ""
                            }`}
                            data-testid="typing-word-cursor"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={nlClass}
                          title="Pressione Enter para o próximo parágrafo"
                        >
                          {isCurrentNl ? "Enter ↵" : "↵"}
                        </span>
                      </React.Fragment>
                    );
                  })()}
              </p>
            ))}
          </div>
        </article>
      </div>

      <footer className="typingWordStatusBar">
        <div className="typingWordStatusLeft">
          <span>Página 1 de 1</span>
          <span className="typingWordStatusSep" aria-hidden="true">
            |
          </span>
          <span>
            Palavras: {typedWordsCount} de {textItem.wordCount}
          </span>
          <span className="typingWordStatusSep hidden sm:inline" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline">
            Parágrafo {activeParagraphNumber} de {paragraphRanges.length}
          </span>
        </div>

        <div className="typingWordStatusRight">
          {focusLost && !finished ? (
            <button
              type="button"
              onClick={focusInput}
              className="typingWordFocusNotice"
            >
              Clique na folha para continuar digitando
            </button>
          ) : (
            <span className="hidden md:inline">Português (Brasil)</span>
          )}
          <div className="typingWordMiniProgress" title={`${progressPercent}% concluído`}>
            <div className="typingWordMiniProgressTrack">
              <div
                className="typingWordMiniProgressFill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span>{progressPercent}%</span>
          </div>
        </div>
      </footer>

      {finished && resultSummary && (
        <div
          className="typingWordResultBackdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Texto concluído"
        >
          <div className="typingWordResultCard">
            <div className="typingWordResultIcon">
              <Icon fafa="faCheck" width={22} />
            </div>
            <h2 className="typingWordResultTitle">Documento concluído</h2>
            <p className="typingWordResultDocName">{textItem.title}</p>

            <div className="typingWordResultMetrics">
              <div className="typingWordResultMetric">
                <span>Tempo</span>
                <strong>{formatElapsedTime(resultSummary.elapsedMs)}</strong>
              </div>
              <div className="typingWordResultMetric">
                <span>Velocidade</span>
                <strong>{resultSummary.wpm} PPM</strong>
              </div>
              <div className="typingWordResultMetric">
                <span>Precisão</span>
                <strong>{resultSummary.accuracy}%</strong>
              </div>
              <div className="typingWordResultMetric">
                <span>Palavras</span>
                <strong>{resultSummary.wordCount}</strong>
              </div>
            </div>

            <div className="typingWordResultActions">
              {hasNextText && (
                <button
                  type="button"
                  onClick={onNextText}
                  className="typingWordPrimaryAction"
                >
                  Próximo texto
                </button>
              )}
              <button
                type="button"
                onClick={resetPractice}
                className="typingWordSecondaryAction"
              >
                Digitar novamente
              </button>
              <button
                type="button"
                onClick={onBack}
                className="typingWordGhostAction"
              >
                Voltar à lista de textos
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
