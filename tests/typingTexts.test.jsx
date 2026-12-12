/**
 * @vitest-environment jsdom
 */

import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
} from "@testing-library/react";
import { Provider } from "react-redux";
import {
  TYPING_LONG_TEXTS,
  TYPING_TEXT_CATEGORIES,
  countTypingWords,
} from "../src/containers/applications/apps/assets/typingLongTexts";
import {
  TypingWordSheet,
  computeAutoScrollTop,
} from "../src/containers/applications/apps/typing/TypingWordSheet";
import { TypingApp } from "../src/containers/applications/apps/typing/typing";
import { api } from "../src/lib/api";

const createStoreMock = (overrides = {}) => {
  const state = {
    apps: {
      typing: {
        hide: false,
        max: false,
        size: "full",
        z: 10,
        icon: "typing",
        payload: null,
      },
    },
    setting: {
      person: {
        id: "user-1",
        username: "aluno_textos",
        name: "Aluno Textos",
        role: "aluno",
        turmaId: "turma-1",
      },
    },
    sidepane: { banhide: true },
    ...overrides,
  };

  return {
    getState: () => state,
    subscribe: () => () => {},
    dispatch: vi.fn(),
  };
};

describe("Catálogo de Textos Longos - Digitação", () => {
  it("deve oferecer vários textos longos com múltiplos parágrafos e pontuação digitável", () => {
    expect(TYPING_LONG_TEXTS.length).toBeGreaterThanOrEqual(20);
    expect(TYPING_TEXT_CATEGORIES).toContain("Todos");
    expect(TYPING_TEXT_CATEGORIES).toContain("Contos de fadas");
    expect(TYPING_TEXT_CATEGORIES).toContain("Histórias");

    const ids = new Set();
    for (const item of TYPING_LONG_TEXTS) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);

      expect(item.title.length).toBeGreaterThan(5);
      expect(item.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(item.text.length).toBeGreaterThanOrEqual(700);
      expect(item.wordCount).toBe(countTypingWords(item.text));
      expect(TYPING_TEXT_CATEGORIES).toContain(item.category);

      // Evita caracteres tipográficos que não existem diretamente no teclado ABNT2
      expect(item.text).not.toMatch(/[“”‘’—…]/);
    }
  });

  it("deve incluir contos de fadas e histórias de 300, 400, 500 e 600 palavras", () => {
    const expectedCounts = [300, 400, 500, 600];

    const fairyTaleCounts = TYPING_LONG_TEXTS.filter(
      (item) => item.category === "Contos de fadas"
    ).map((item) => item.wordCount);
    const storyCounts = TYPING_LONG_TEXTS.filter(
      (item) => item.category === "Histórias"
    ).map((item) => item.wordCount);

    for (const count of expectedCounts) {
      expect(fairyTaleCounts).toContain(count);
      expect(storyCounts).toContain(count);
    }
  });
});

describe("Rolagem automática da folha estilo Word", () => {
  it("não rola quando o cursor já está dentro da faixa confortável", () => {
    const next = computeAutoScrollTop({
      cursorTop: 260,
      containerTop: 100,
      containerHeight: 500,
      currentScrollTop: 100,
      scrollHeight: 1600,
    });
    expect(next).toBeNull();
  });

  it("rola suavemente para baixo quando o cursor avança abaixo da zona confortável", () => {
    const next = computeAutoScrollTop({
      cursorTop: 420,
      containerTop: 100,
      containerHeight: 500,
      currentScrollTop: 100,
      scrollHeight: 1600,
    });
    expect(next).toBe(250);
  });

  it("rola para cima quando o usuário apaga texto e recua acima da faixa confortável", () => {
    const next = computeAutoScrollTop({
      cursorTop: 150,
      containerTop: 100,
      containerHeight: 500,
      currentScrollTop: 400,
      scrollHeight: 1600,
    });
    expect(next).toBe(280);
  });

  it("respeita o limite máximo de rolagem do contêiner", () => {
    const next = computeAutoScrollTop({
      cursorTop: 580,
      containerTop: 100,
      containerHeight: 500,
      currentScrollTop: 900,
      scrollHeight: 1450,
    });
    expect(next).toBe(950);
  });
});

describe("Folha estilo Word e Aba Textos no app de Digitação", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(api, "getTypingProgress").mockResolvedValue({
      completedLessons: [],
    });
    vi.spyOn(api, "getTypingSettings").mockResolvedValue({
      settings: { passMinWpm: 35, passMinAccuracy: 95 },
    });
    vi.spyOn(api, "getTypingGameSettings").mockResolvedValue({
      settings: {
        passMinWpm: 30,
        passMinAccuracy: 90,
        maxLives: 5,
        gameSpeed: 50,
        gameSpeedBoost: 20,
      },
    });
    vi.spyOn(api, "subscribeTypingSettings").mockReturnValue({
      close: () => {},
    });
    vi.spyOn(api, "subscribeTypingGameSettings").mockReturnValue({
      close: () => {},
    });
    vi.spyOn(api, "getTurmas").mockResolvedValue({ turmas: [] });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("exibe a aba Textos no app de Digitação, filtra textos e abre a folha estilo Word sem o HUD convencional", () => {
    const store = createStoreMock();
    render(
      <Provider store={store}>
        <TypingApp standalone={true} />
      </Provider>
    );

    const textsTab = screen.getByRole("button", { name: "Textos" });
    fireEvent.click(textsTab);

    expect(screen.getByText("Textos para Digitação")).toBeTruthy();
    expect(
      screen.getByText("A Rotina de um Escritório Moderno")
    ).toBeTruthy();

    // Filtra por categoria Tecnologia
    const techButton = screen.getByRole("button", { name: "Tecnologia" });
    fireEvent.click(techButton);
    expect(techButton.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("A Evolução dos Computadores")).toBeTruthy();
    expect(
      screen.queryByText("A Rotina de um Escritório Moderno")
    ).toBeNull();

    // Abre o texto na folha estilo Word
    fireEvent.click(screen.getByText("A Evolução dos Computadores"));

    expect(screen.getByTestId("typing-word-workspace")).toBeTruthy();
    expect(screen.getByText("A Evolução dos Computadores.docx")).toBeTruthy();

    // Garante que o HUD convencional da lição e a barra principal não aparecem
    expect(screen.queryByText("Lição em andamento")).toBeNull();
    expect(screen.queryByRole("button", { name: "Ranking" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Games" })).toBeNull();
  });

  it("rola automaticamente ao avançar na folha, aceita Enter entre parágrafos e conclui o documento", () => {
    const sampleText = {
      id: "sample-doc",
      title: "Texto de Teste",
      category: "Redação",
      level: "Iniciante",
      subtitle: "Texto curto para validar digitação e rolagem.",
      paragraphs: ["Olá mundo.", "Segunda linha."],
      text: "Olá mundo.\nSegunda linha.",
      wordCount: 4,
      charCount: 25,
      paragraphCount: 2,
      estimatedMinutes: 1,
    };

    const onComplete = vi.fn();
    const onBack = vi.fn();

    const store = createStoreMock();
    render(
      <Provider store={store}>
        <TypingWordSheet
          textItem={sampleText}
          onBack={onBack}
          onComplete={onComplete}
          hasNextText={false}
        />
      </Provider>
    );

    const viewport = screen.getByTestId("typing-word-scroll-viewport");
    const scrollToMock = vi.fn();
    viewport.scrollTo = scrollToMock;

    Object.defineProperty(viewport, "clientHeight", {
      value: 400,
      configurable: true,
    });
    Object.defineProperty(viewport, "scrollHeight", {
      value: 1400,
      configurable: true,
    });

    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
      function () {
        if (this === viewport) {
          return {
            top: 0,
            bottom: 400,
            left: 0,
            right: 800,
            width: 800,
            height: 400,
          };
        }
        if (this.dataset?.testid === "typing-word-cursor") {
          return {
            top: 340,
            bottom: 364,
            left: 100,
            right: 102,
            width: 2,
            height: 24,
          };
        }
        return {
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          width: 0,
          height: 0,
        };
      }
    );

    const input = screen.getByLabelText("Área de digitação do texto Texto de Teste");
    fireEvent.change(input, { target: { value: "Olá mundo.\n" } });
    fireEvent.change(input, { target: { value: "Olá mundo.\nS" } });
    expect(scrollToMock).toHaveBeenCalledWith({
      top: 204,
      behavior: "smooth",
    });

    // Conclui o restante do texto
    fireEvent.change(input, {
      target: { value: "Olá mundo.\nSegunda linha." },
    });

    expect(screen.getByText("Documento concluído")).toBeTruthy();
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete.mock.calls[0][0]).toBe("sample-doc");
    expect(onComplete.mock.calls[0][1].accuracy).toBe(100);
  });
});
