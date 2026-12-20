import React from "react";
import "./gameRankingBoard.scss";

const PLACE_LABELS = ["1º", "2º", "3º"];

const formatStats = (stats = []) =>
  stats.map((stat) => `${stat.label} ${stat.value}`).join(" · ");

export const GameRankingBoard = ({
  title = "Ranking",
  subtitle,
  entries = [],
  emptyMessage = "Nenhuma pontuação registrada ainda.",
  tone = "light",
  scoreLabel = "Pontos",
  loading = false,
}) => {
  const leaders = entries.slice(0, 3);
  const rest = entries.slice(3);

  if (loading) {
    return (
      <section className={`gameRankingBoard tone-${tone} isLoading`}>
        <div className="gameRankingLoader" role="status">
          Carregando ranking...
        </div>
      </section>
    );
  }

  return (
    <section className={`gameRankingBoard tone-${tone}`} aria-label={title}>
      <header className="gameRankingHeader">
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </header>

      {entries.length === 0 ? (
        <div className="gameRankingEmpty">{emptyMessage}</div>
      ) : (
        <>
          <ol className="gameRankingLeaders">
            {leaders.map((entry, index) => (
              <li
                key={entry.id || `${entry.name}-${index}`}
                className={`gameRankingLeader ${entry.isMe ? "isMe" : ""}`}
              >
                <span className="gameRankingPlace">{PLACE_LABELS[index]}</span>
                <strong className="gameRankingName" title={entry.name}>
                  {entry.name}
                  {entry.isMe ? <em>Você</em> : null}
                </strong>
                <span className="gameRankingScore">
                  {entry.score ?? 0}
                  <small>{scoreLabel}</small>
                </span>
                {entry.stats?.length ? (
                  <span className="gameRankingMeta">{formatStats(entry.stats)}</span>
                ) : null}
              </li>
            ))}
          </ol>

          {rest.length > 0 ? (
            <ol className="gameRankingList" start={4}>
              {rest.map((entry, index) => (
                <li
                  key={entry.id || `${entry.name}-${index + 3}`}
                  className={`gameRankingRow ${entry.isMe ? "isMe" : ""}`}
                >
                  <span className="gameRankingRowPlace">{index + 4}</span>
                  <div className="gameRankingRowMain">
                    <strong title={entry.name}>
                      {entry.name}
                      {entry.isMe ? <em>Você</em> : null}
                    </strong>
                    {entry.stats?.length ? (
                      <span>{formatStats(entry.stats)}</span>
                    ) : null}
                  </div>
                  <span className="gameRankingRowScore">{entry.score ?? 0}</span>
                </li>
              ))}
            </ol>
          ) : null}
        </>
      )}
    </section>
  );
};

export default GameRankingBoard;
