import "./TypingTextsView.scss";
import React, { useMemo, useState } from "react";
import { Icon } from "../../../../utils/general";
import {
  TYPING_LONG_TEXTS,
  TYPING_TEXT_CATEGORIES,
} from "../assets/typingLongTexts";

const LEVEL_BADGE_CLASSES = {
  Iniciante:
    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800/60",
  Intermediário:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800/60",
  Avançado:
    "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800/60",
};

export const TypingTextsView = ({
  completedTexts = {},
  onSelectText,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredTexts = useMemo(() => {
    return TYPING_LONG_TEXTS.filter((item) => {
      if (selectedCategory !== "Todos" && item.category !== selectedCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.subtitle.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.level.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedCategory, normalizedQuery]);

  const completedCount = useMemo(
    () =>
      TYPING_LONG_TEXTS.filter((item) => Boolean(completedTexts[item.id]))
        .length,
    [completedTexts]
  );

  return (
    <div className="typingTextsCatalog max-w-6xl mx-auto p-6 md:p-10 animate-fade-in pb-20">
      <div className="mb-6 border-b border-gray-200 dark:border-gray-800 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Textos para Digitação
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 font-medium max-w-2xl">
            Escolha um texto longo para praticar digitação contínua em uma folha
            limpa no estilo Word, com rolagem automática conforme você avança.
          </p>
        </div>

        <div className="text-sm font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/20 px-3.5 py-1.5 rounded-lg border border-blue-200 dark:border-blue-800/60 self-start md:self-auto whitespace-nowrap">
          {completedCount} / {TYPING_LONG_TEXTS.length} Concluídos
        </div>
      </div>

      <div className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar textos por categoria"
        >
          {TYPING_TEXT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-colors ${
                  active
                    ? "bg-[#185abd] text-white shadow-sm"
                    : "bg-gray-100 dark:bg-[#202024] text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon fafa="faSearch" width={12} />
          </span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Buscar texto por tema ou título..."
            aria-label="Buscar texto por tema ou título"
            className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#18181b] pl-9 pr-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 outline-none focus:border-[#185abd]"
          />
        </div>
      </div>

      {filteredTexts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center text-gray-500 dark:text-gray-400">
          <p className="font-semibold text-base">
            Nenhum texto encontrado com esse filtro.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("Todos");
              setSearchTerm("");
            }}
            className="mt-3 px-4 py-2 text-xs font-bold rounded-lg bg-[#185abd] text-white hover:brightness-110 transition-all"
          >
            Mostrar todos os textos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredTexts.map((item) => {
            const record = completedTexts[item.id];
            const isCompleted = Boolean(record);
            const levelBadgeClass =
              LEVEL_BADGE_CLASSES[item.level] || LEVEL_BADGE_CLASSES.Iniciante;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectText(item)}
                className={`typingTextCard text-left group relative flex flex-col justify-between p-5 rounded-xl border-2 transition-all ${
                  isCompleted
                    ? "bg-green-50/70 dark:bg-green-900/10 border-green-500/70 hover:border-green-500"
                    : "bg-white dark:bg-[#18181b] border-gray-200 dark:border-gray-800 hover:border-[#185abd] dark:hover:border-[#3b82f6]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#185abd] dark:text-blue-400">
                        <Icon fafa="faFileAlt" width={11} />
                        {item.category}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${levelBadgeClass}`}
                      >
                        {item.level}
                      </span>
                    </div>

                    {isCompleted && (
                      <span className="bg-green-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                        <Icon fafa="faCheck" width={9} />
                        Concluído
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-[#185abd] dark:group-hover:text-blue-400 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                    {item.subtitle}
                  </p>

                  <div className="typingTextCardPreview mt-4 p-3 rounded-lg bg-gray-50 dark:bg-[#202024] border border-gray-100 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.paragraphs[0]}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[11px] font-semibold text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-3">
                    <span>{item.wordCount} palavras</span>
                    <span>{item.paragraphCount} parágrafos</span>
                    <span>~{item.estimatedMinutes} min</span>
                  </div>
                  {record?.bestWpm ? (
                    <span className="font-mono font-bold text-green-700 dark:text-green-400">
                      {record.bestWpm} PPM · {record.bestAccuracy}%
                    </span>
                  ) : (
                    <span className="font-bold text-[#185abd] dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
                      Abrir folha
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
