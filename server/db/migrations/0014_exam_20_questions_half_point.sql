-- Migration 0014: Ajusta provas com 20 questões para 0,5 ponto por questão (nota máxima 10)
-- e recalcula respostas e submissões já concluídas no histórico.

ALTER TABLE exam_questions
  ALTER COLUMN points TYPE DECIMAL USING points::DECIMAL;

UPDATE exam_questions q
SET points = 0.5
WHERE q.exam_id IN (
  SELECT exam_id
  FROM exam_questions
  GROUP BY exam_id
  HAVING COUNT(*) = 20
);

UPDATE exam_answers a
SET points_awarded = CASE WHEN a.is_correct THEN 0.5 ELSE 0 END
FROM exam_questions q
WHERE a.question_id = q.id
  AND q.exam_id IN (
    SELECT exam_id
    FROM exam_questions
    GROUP BY exam_id
    HAVING COUNT(*) = 20
  );

UPDATE exam_submissions s
SET
  score_mcq = COALESCE(calc.score_mcq, 0),
  score_practical = COALESCE(calc.score_practical, 0),
  total_score = COALESCE(calc.score_mcq, 0) + COALESCE(calc.score_practical, 0)
FROM (
  SELECT
    s2.id AS submission_id,
    SUM(CASE WHEN q.type = 'mcq' THEN a.points_awarded ELSE 0 END) AS score_mcq,
    SUM(CASE WHEN q.type = 'practical' THEN a.points_awarded ELSE 0 END) AS score_practical
  FROM exam_submissions s2
  LEFT JOIN exam_answers a ON a.submission_id = s2.id
  LEFT JOIN exam_questions q ON q.id = a.question_id
  WHERE s2.exam_id IN (
    SELECT exam_id
    FROM exam_questions
    GROUP BY exam_id
    HAVING COUNT(*) = 20
  )
  GROUP BY s2.id
) calc
WHERE s.id = calc.submission_id;
