import React, { useState, useEffect } from "react";
import { api } from "../../../../../lib/api";

export const StudentSelector = ({
  turmaId,
  value,
  onChange,
  disabled = false,
  placeholder = "Todos os alunos",
}) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!turmaId) {
      setStudents([]);
      return;
    }

    let isMounted = true;
    setLoading(true);

    api
      .getUsers({ turmaId, role: "aluno" })
      .then((data) => {
        if (!isMounted) return;
        const list = (data.users || []).filter(
          (u) => u.role === "aluno" && (!turmaId || u.turmaId === turmaId)
        );
        list.sort((a, b) =>
          (a.displayName || a.username || "").localeCompare(
            b.displayName || b.username || "",
            "pt-BR",
            { sensitivity: "base" }
          )
        );
        setStudents(list);
      })
      .catch((err) => {
        if (isMounted) {
          console.error("Erro ao carregar alunos:", err);
          setStudents([]);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [turmaId]);

  return (
    <select
      className="turma-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled || !turmaId || loading}
      title={
        !turmaId
          ? "Selecione uma turma primeiro"
          : loading
          ? "Carregando alunos..."
          : "Filtrar por aluno"
      }
    >
      <option value="">
        {loading
          ? "Carregando alunos..."
          : !turmaId
          ? "Selecione uma turma primeiro"
          : placeholder}
      </option>
      {students.map((student) => (
        <option key={student.id} value={student.id}>
          {student.displayName || student.username}{" "}
          {student.username ? `(@${student.username})` : ""}
        </option>
      ))}
    </select>
  );
};
