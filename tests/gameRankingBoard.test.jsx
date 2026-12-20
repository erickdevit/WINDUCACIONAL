/**
 * @vitest-environment jsdom
 */

import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GameRankingBoard } from "../src/components/shared/GameRankingBoard";

describe("GameRankingBoard", () => {
  it("mostra o pódio, destaca o jogador atual e lista o restante", () => {
    render(
      <GameRankingBoard
        title="Hall da Fama"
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

    expect(screen.getAllByText("Ana Souza").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Bruno Lima").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Você").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Diego Alves").length).toBeGreaterThan(0);
    expect(screen.getByText("Campeão")).toBeTruthy();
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
