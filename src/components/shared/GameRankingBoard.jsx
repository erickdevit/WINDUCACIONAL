import React from "react";
import "./gameRankingBoard.scss";

const PLACE_LABELS = ["Campeão", "Vice", "Terceiro"];

const MedalGlyph = ({ place }) => (
  <svg
    className={`gameRankingMedal isPlace${place}`}
    viewBox="0 0 64 64"
    aria-hidden="true"
  >
    <circle cx="32" cy="28" r="18" />
    <path d="M22 44 L18 60 L32 52 L46 60 L42 44" />
    <text x="32" y="34" textAnchor="middle">
      {place}
    </text>
  </svg>
);

const initialsOf = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "?";

export const GameRankingBoard = ({
  title = "Hall da Fama",
  subtitle,
  bannerSrc = "/img/games/ranking-trophy-banner.jpg",
  entries = [],
  emptyMessage = "Nenhuma pontuação registrada ainda.",
  theme = "gold",
  scoreLabel = "Pontos",
  loading = false,
  headerExtra = null,
}) => {
  const podium = entries.slice(0, 3);
  const podiumOrder = [1, 0, 2].filter((index) => podium[index]);

  if (loading) {
    return (
      <div className={`gameRankingBoard theme-${theme} isLoading`}>
        <div className="gameRankingLoader" role="status">
          Carregando ranking...
        </div>
      </div>
    );
  }

  return (
    <section className={`gameRankingBoard theme-${theme}`} aria-label={title}>
      <header className="gameRankingHero">
        {bannerSrc ? (
          <img src={bannerSrc} alt="" className="gameRankingBanner" />
        ) : null}
        <div className="gameRankingHeroCopy">
          <p className="gameRankingKicker">Ranking</p>
          <h2>{title}</h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        {headerExtra}
      </header>

      {entries.length === 0 ? (
        <div className="gameRankingEmpty">{emptyMessage}</div>
      ) : (
        <>
          <div className="gameRankingPodium" role="list">
            {podiumOrder.map((index) => {
              const entry = podium[index];
              const place = index + 1;
              return (
                <article
                  key={entry.id || `${entry.name}-${place}`}
                  className={`gameRankingPodiumCard isPlace${place} ${
                    entry.isMe ? "isMe" : ""
                  }`}
                  role="listitem"
                >
                  <MedalGlyph place={place} />
                  <div className="gameRankingAvatar" aria-hidden="true">
                    {initialsOf(entry.name)}
                  </div>
                  <strong className="gameRankingName">
                    {entry.name}
                    {entry.isMe ? <em>Você</em> : null}
                  </strong>
                  <span className="gameRankingPlace">{PLACE_LABELS[index]}</span>
                  <div className="gameRankingScore">
                    <b>{entry.score ?? 0}</b>
                    <small>{scoreLabel}</small>
                  </div>
                  {entry.stats?.length ? (
                    <ul className="gameRankingMiniStats">
                      {entry.stats.map((stat) => (
                        <li key={stat.label}>
                          <span>{stat.label}</span>
                          <strong>{stat.value}</strong>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              );
            })}
          </div>

          <ol className="gameRankingList">
            {entries.map((entry, index) => (
              <li
                key={entry.id || `${entry.name}-${index}`}
                className={`gameRankingRow ${entry.isMe ? "isMe" : ""} ${
                  index < 3 ? "isPodium" : ""
                }`}
              >
                <span className="gameRankingRowPlace">
                  {index < 3 ? <MedalGlyph place={index + 1} /> : index + 1}
                </span>
                <span className="gameRankingAvatar isSmall" aria-hidden="true">
                  {initialsOf(entry.name)}
                </span>
                <div className="gameRankingRowMain">
                  <strong>
                    {entry.name}
                    {entry.isMe ? <em>Você</em> : null}
                  </strong>
                  {entry.stats?.length ? (
                    <span className="gameRankingRowStats">
                      {entry.stats
                        .map((stat) => `${stat.label}: ${stat.value}`)
                        .join(" · ")}
                    </span>
                  ) : null}
                </div>
                <div className="gameRankingRowScore">
                  <b>{entry.score ?? 0}</b>
                  <small>{scoreLabel}</small>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
};

export default GameRankingBoard;
