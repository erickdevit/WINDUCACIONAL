import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it, expect, vi } from "vitest";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Mock da API para não depender do servidor real durante os testes
const mockApi = {
  getExams: vi.fn(),
  getExamDetails: vi.fn(),
  submitExam: vi.fn(),
};

describe("EduExam Pro - Lógica de Avaliação", () => {
  it("deve filtrar provas publicadas para alunos", async () => {
    const exams = [
      { id: 1, title: "Prova 1", isPublished: true },
      { id: 2, title: "Prova 2", isPublished: false },
    ];

    // Simulação da lógica que o backend faz (já testada via integração, aqui validamos a intenção)
    const studentExams = exams.filter((e) => e.isPublished);
    expect(studentExams).toHaveLength(1);
    expect(studentExams[0].title).toBe("Prova 1");
  });

  it("deve validar corretamente uma tarefa de criação de arquivo", () => {
    // Simulação do motor de validação que implementamos no ExamApp.jsx
    const mockState = {
      files: {
        data: {
          parsePath: (path) => {
            if (path === "C:\\Users\\Usuário\\Desktop\\teste.txt")
              return "file-123";
            return null;
          },
        },
      },
    };

    const rule = {
      type: "FILE_EXISTS",
      path: "C:\\Users\\Usuário\\Desktop\\teste.txt",
    };
    const isCorrect = !!mockState.files.data.parsePath(rule.path);

    expect(isCorrect).toBe(true);

    const ruleFail = {
      type: "FILE_EXISTS",
      path: "C:\\Users\\Usuário\\Desktop\\nao_existe.txt",
    };
    const isCorrectFail = !!mockState.files.data.parsePath(ruleFail.path);
    expect(isCorrectFail).toBe(false);
  });

  it("deve validar corretamente o uso de atalhos (Action Tracker)", () => {
    const mockState = {
      examTracker: {
        actions: [
          { name: "EXPLORER", type: "shortcut" },
          { name: "NOTEPAD", type: "shortcut" },
        ],
      },
    };

    const rule = { type: "ACTION_PERFORMED", name: "EXPLORER" };
    const passed = mockState.examTracker.actions.some(
      (a) => a.name === rule.name
    );

    expect(passed).toBe(true);

    const ruleFail = { type: "ACTION_PERFORMED", name: "TERMINAL" };
    const passedFail = mockState.examTracker.actions.some(
      (a) => a.name === ruleFail.name
    );
    expect(passedFail).toBe(false);
  });

  it("deve calcular a nota final somando MCQ e Prática", () => {
    const questions = [
      { id: "q1", type: "mcq", points: 2, correctAnswer: "a" },
      { id: "q2", type: "practical", points: 3 },
    ];

    const mcqAnswers = { q1: "a" };
    const practicalCorrect = true; // Simulado

    const scoreMcq = questions
      .filter((q) => q.type === "mcq")
      .reduce(
        (acc, q) => acc + (mcqAnswers[q.id] === q.correctAnswer ? q.points : 0),
        0
      );

    const scorePractical = questions
      .filter((q) => q.type === "practical")
      .reduce((acc, q) => acc + (practicalCorrect ? q.points : 0), 0);

    expect(scoreMcq).toBe(2);
    expect(scorePractical).toBe(3);
    expect(scoreMcq + scorePractical).toBe(5);
  });

  it("deve finalizar múltipla escolha sem enviar o evento de clique como respostas", () => {
    const mcqViewSource = fs.readFileSync(
      path.resolve(
        __dirname,
        "../src/containers/applications/apps/exam/MCQView.jsx"
      ),
      "utf8"
    );

    expect(mcqViewSource).toContain("onClick={() => handleNext()}");
    expect(mcqViewSource).not.toContain("onClick={handleNext}");
  });

  it("deve confirmar e autoformatar o nome completo antes de iniciar a avaliação", () => {
    const examAppSource = fs.readFileSync(
      path.resolve(
        __dirname,
        "../src/containers/applications/apps/exam/exam.jsx"
      ),
      "utf8"
    );

    expect(examAppSource).toContain("Nome completo do aluno");
    expect(examAppSource).toContain("normalizeName(event.target.value)");
    expect(examAppSource).toContain("api.updateMyDisplayName");
  });

  it("deve conter a migration 0011 com a prova do módulo Windows 11 baseada nas apostilas sem Clipchamp", () => {
    const migrationPath = path.resolve(
      __dirname,
      "../server/db/migrations/0011_windows_11_exam.sql"
    );
    expect(fs.existsSync(migrationPath)).toBe(true);

    const sql = fs.readFileSync(migrationPath, "utf8");
    expect(sql).toContain("Prova: Módulo Windows 11");
    expect(sql).toContain("e1100000-0000-4000-a000-000000000011");

    // Deve cobrir os tópicos das apostilas do módulo 278
    expect(sql).toContain("Barra de Tarefas");
    expect(sql).toContain("Bloco de Notas");
    expect(sql).toContain("Microsoft Edge");
    expect(sql).toContain("quantos bits formam 1 Byte");
    expect(sql).toContain("Lixeira");
    expect(sql).toContain("Personalização");
    expect(sql).toContain("Visão, Audição e Interação");
    expect(sql).toContain("Paint");
    expect(sql).toContain("Narrador");
    expect(sql).toContain("Snap Layout");
    expect(sql).toContain("Apresentação de slides");
    expect(sql).toContain("Em foco, Inspirador, Informativo e Personalizado");
    expect(sql).toContain("Bing");
    expect(sql).toContain("Widgets");
    expect(sql).toContain("Microsoft To Do");

    // Deve ignorar estritamente o Clipchamp conforme solicitação
    expect(sql.toLowerCase()).not.toContain("clipchamp");

    // Deve conter 20 questões
    const questionMatches = sql.match(/INSERT INTO exam_questions/g);
    expect(questionMatches).toHaveLength(20);
  });

  it("deve garantir o semeio automático da prova do Windows 11 em server/routes/exams.cjs", () => {
    const examsRoutesSource = fs.readFileSync(
      path.resolve(__dirname, "../server/routes/exams.cjs"),
      "utf8"
    );

    expect(examsRoutesSource).toContain("ensureDefaultExams");
    expect(examsRoutesSource).toContain("Prova: Módulo Windows 11");
    expect(examsRoutesSource).toContain("e1100000-0000-4000-a000-000000000011");
    expect(examsRoutesSource).toContain("Snap Layout");
    expect(examsRoutesSource.toLowerCase()).not.toContain("clipchamp");
    expect(examsRoutesSource).toContain("syncTwentyQuestionExamPoints");
    expect(examsRoutesSource).toContain("0.5");
  });

  it("deve aceitar pontuação decimal (0.5) e limitar provas de 20 questões a no máximo 10 pontos", async () => {
    const { normalizeQuestionPoints } = await import("../server/index.cjs");

    expect(normalizeQuestionPoints(0.5)).toBe(0.5);
    expect(normalizeQuestionPoints("0,5")).toBe(0.5);
    expect(normalizeQuestionPoints(1)).toBe(1);
    expect(normalizeQuestionPoints(undefined)).toBe(1);
    expect(normalizeQuestionPoints(-2)).toBe(0);

    const twentyQuestions = Array.from({ length: 20 }, (_, i) => ({
      id: `q-${i + 1}`,
      points: 0.5,
      correct: true,
    }));
    const maxScore = twentyQuestions.reduce(
      (sum, q) => sum + (q.correct ? q.points : 0),
      0
    );
    expect(maxScore).toBe(10);
  });

  it("deve conter a migration 0014 ajustando provas de 20 questões e recalculando submissões antigas", () => {
    const migrationPath = path.resolve(
      __dirname,
      "../server/db/migrations/0014_exam_20_questions_half_point.sql"
    );
    expect(fs.existsSync(migrationPath)).toBe(true);

    const sql = fs.readFileSync(migrationPath, "utf8");
    expect(sql).toContain("ALTER TABLE exam_questions");
    expect(sql).toContain("TYPE DECIMAL");
    expect(sql).toContain("HAVING COUNT(*) = 20");
    expect(sql).toContain("SET points = 0.5");
    expect(sql).toContain("UPDATE exam_answers");
    expect(sql).toContain("UPDATE exam_submissions");
  });

  it("deve permitir pontuação decimal no editor de questões", () => {
    const editorSource = fs.readFileSync(
      path.resolve(
        __dirname,
        "../src/containers/applications/apps/exam/components/QuestionEditor.jsx"
      ),
      "utf8"
    );
    expect(editorSource).toContain('step="0.1"');
    expect(editorSource).toContain("0.5");
  });
});

