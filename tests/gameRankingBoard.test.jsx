/**
 * @vitest-environment jsdom
 */

import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GameRankingBoard } from "../src/components/shared/GameRankingBoard";

describe("GameRankingBoard", () => {
  it("mostra os três primeiros e lista o restante sem repetir o pódio", () => {
    render(
      <GameRankingBoard
        title="Ranking"
        entries={[
          {
            id: "1",
            name: "Ana Souza",
            score: 120,
            stats: [{ label: "PPM", value: 42 }],
          },
          { id: "2", name: "Bruno Lima", score: 90, isMe: true },
          { id: "3", name: "Carla Dias", score: 70 },
          { id: "4", name: "Diego Alves", score: 40 },
        ]}
      />
    );

    expect(screen.getByText("Ana Souza")).toBeTruthy();
    expect(screen.getByText("Bruno Lima")).toBeTruthy();
    expect(screen.getByText("Você")).toBeTruthy();
    expect(screen.getByText("Diego Alves")).toBeTruthy();
    expect(screen.getByText("1º")).toBeTruthy();
    expect(screen.queryByText("Campeão")).toBeNull();
  });

  it("mostra a mensagem vazia quando não há pontuação", () => {
    render(
      <GameRankingBoard
        title="Ranking Kids"
        emptyMessage="Nenhum herói registrou pontos ainda."
        entries={[]}
      />
    );

    expect(
      screen.getByText("Nenhum herói registrou pontos ainda.")
    ).toBeTruthy();
  });
});
