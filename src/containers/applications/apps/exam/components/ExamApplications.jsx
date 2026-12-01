import React, { useEffect, useMemo, useState } from "react";
import { api } from "../../../../../lib/api";
import { Icon } from "../../../../../utils/general";
import { TurmaSelector } from "./TurmaSelector";
import { StudentSelector } from "./StudentSelector";

const assignmentLabels = {
  created: "Criada",
  existing: "Já existia",
  skipped: "Ignorada",
};

const submissionLabels = {
  pending: "Pendente",
  in_progress: "Em andamento",
  completed: "Concluída",
  removed: "Removida",
  retained: "Mantida",
  skipped: "Ignorada",
};

const formatDateTime = (value) =>
  value ? new Date(value).toLocaleString("pt-BR") : "-";

const getSubmissionStatus = (item) => {
  if (item.removalStatus === "removed") return "removed";
  if (item.removalStatus === "retained" && item.assignmentStatus !== "created")
    return "retained";
  if (item.assignmentStatus === "skipped") return "skipped";
  return item.submissionStatus || "pending";
};

export const ExamApplications = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCancelled, setShowCancelled] = useState(true);
  const [selectedTurmaId, setSelectedTurmaId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [viewMode, setViewMode] = useState("turma"); // "turma" | "aluno"
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [confirmModal, setConfirmModal] = useState(null);

  const loadData = async (turmaId, studentId) => {
    setLoading(true);
    try {
      const data = await api.getExamApplications(
        turmaId || undefined,
        studentId || undefined
      );
      setApplications(data.applications || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(selectedTurmaId, selectedStudentId);
  }, [selectedTurmaId, selectedStudentId]);

  const handleTurmaChange = (turmaId) => {
    setSelectedTurmaId(turmaId);
    setSelectedStudentId("");
    setSelectedApplicationId("");
  };

  const handleStudentChange = (studentId) => {
    setSelectedStudentId(studentId);
    if (studentId) {
      setViewMode("aluno");
      setSelectedApplicationId("all");
    }
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    if (mode === "turma") {
      setSelectedStudentId("");
      setSelectedApplicationId("");
    } else {
      setSelectedApplicationId("all");
    }
  };

  const visibleApplications = useMemo(() => {
    let list = applications;
    if (!showCancelled) {
      list = list.filter((a) => !a.cancelledAt);
    }
    if (selectedStudentId) {
      list = list.filter((a) =>
        a.items?.some((item) => item.userId === selectedStudentId)
      );
    }
    return list;
  }, [applications, showCancelled, selectedStudentId]);

  const allStudentItems = useMemo(() => {
    if (!selectedStudentId) return [];
    const items = [];
    visibleApplications.forEach((application) => {
      (application.items || []).forEach((item) => {
        if (item.userId === selectedStudentId) {
          items.push({
            ...item,
            batchId: application.id,
            batchCreatedAt: application.createdAt,
            batchModeLabel: application.modeLabel,
            batchCancelledAt: application.cancelledAt,
            appliedBy: application.appliedBy,
            cancelledBy: application.cancelledBy,
          });
        }
      });
    });
    return items;
  }, [visibleApplications, selectedStudentId]);

  const currentStudentInfo = useMemo(() => {
    if (!selectedStudentId) return null;
    const foundItem = allStudentItems[0];
    if (foundItem) {
      return {
        displayName: foundItem.displayName,
        username: foundItem.username,
        turmaName: foundItem.turmaName,
      };
    }
    return null;
  }, [selectedStudentId, allStudentItems]);

  useEffect(() => {
    if (viewMode === "aluno" && selectedStudentId) {
      if (!selectedApplicationId) {
        setSelectedApplicationId("all");
      }
    } else {
      if (
        (!selectedApplicationId || selectedApplicationId === "all") &&
        visibleApplications.length > 0
      ) {
        setSelectedApplicationId(visibleApplications[0].id);
      } else if (
        selectedApplicationId &&
        selectedApplicationId !== "all" &&
        !visibleApplications.find((a) => a.id === selectedApplicationId)
      ) {
        setSelectedApplicationId(visibleApplications[0]?.id || "");
      }
    }
  }, [visibleApplications, selectedApplicationId, viewMode, selectedStudentId]);

  const selectedApplication = useMemo(() => {
    if (selectedApplicationId === "all") return null;
    return visibleApplications.find(
      (application) => application.id === selectedApplicationId
    );
  }, [visibleApplications, selectedApplicationId]);

  const totals = useMemo(() => {
    const base = {
      requested: 0,
      created: 0,
      existing: 0,
      skipped: 0,
      removed: 0,
      retained: 0,
      completed: 0,
      inProgress: 0,
      pending: 0,
    };

    if (selectedStudentId) {
      allStudentItems.forEach((item) => {
        base.requested += 1;
        if (item.assignmentStatus === "created") base.created += 1;
        if (item.assignmentStatus === "existing") base.existing += 1;
        if (item.assignmentStatus === "skipped") base.skipped += 1;
        if (item.removalStatus === "removed") base.removed += 1;
        if (item.removalStatus === "retained") base.retained += 1;

        const status = getSubmissionStatus(item);
        if (status === "completed") base.completed += 1;
        if (status === "in_progress") base.inProgress += 1;
        if (status === "pending") base.pending += 1;
      });
      return base;
    }

    return visibleApplications.reduce((acc, application) => {
      acc.requested += application.totalRequested || 0;
      acc.created += application.totalCreated || 0;
      acc.existing += application.totalExisting || 0;
      acc.skipped += application.totalSkipped || 0;
      acc.removed += application.totalRemoved || 0;
      acc.retained += application.totalRetained || 0;
      application.items.forEach((item) => {
        const status = getSubmissionStatus(item);
        if (status === "completed") acc.completed += 1;
        if (status === "in_progress") acc.inProgress += 1;
        if (status === "pending") acc.pending += 1;
      });
      return acc;
    }, base);
  }, [visibleApplications, selectedStudentId, allStudentItems]);

  const visibleItems = useMemo(() => {
    if (selectedStudentId && selectedApplicationId === "all") {
      let items = allStudentItems;
      if (statusFilter === "all") return items;
      if (statusFilter === "skipped")
        return items.filter((item) => item.assignmentStatus === "skipped");
      if (statusFilter === "removed")
        return items.filter((item) => item.removalStatus === "removed");
      if (statusFilter === "retained")
        return items.filter((item) => item.removalStatus === "retained");
      return items.filter((item) => getSubmissionStatus(item) === statusFilter);
    }

    let items = selectedApplication?.items || [];
    if (selectedStudentId) {
      items = items.filter((item) => item.userId === selectedStudentId);
    }
    if (statusFilter === "all") return items;
    if (statusFilter === "skipped")
      return items.filter((item) => item.assignmentStatus === "skipped");
    if (statusFilter === "removed")
      return items.filter((item) => item.removalStatus === "removed");
    if (statusFilter === "retained")
      return items.filter((item) => item.removalStatus === "retained");
    return items.filter((item) => getSubmissionStatus(item) === statusFilter);
  }, [
    selectedApplication,
    statusFilter,
    selectedStudentId,
    selectedApplicationId,
    allStudentItems,
  ]);

  const showConfirm = (title, message) => {
    return new Promise((resolve) => {
      setConfirmModal({
        title,
        message,
        onConfirm: () => {
          setConfirmModal(null);
          resolve(true);
        },
        onCancel: () => {
          setConfirmModal(null);
          resolve(false);
        },
      });
    });
  };

  const handleRemoveApplication = async () => {
    if (!selectedApplication || selectedApplication.cancelledAt) return;
    const confirmed = await showConfirm(
      "Remover aplicação",
      "Apenas atribuições criadas nesta aplicação e ainda não iniciadas serão removidas. Provas já iniciadas, concluídas ou atribuições que já existiam serão mantidas."
    );
    if (!confirmed) return;

    setActionLoading(true);
    try {
      await api.deleteExamApplication(selectedApplication.id, {
        reason: "Aplicação removida pelo professor.",
      });
      await loadData(selectedTurmaId, selectedStudentId);
    } catch (error) {
      console.error(error);
    } finally {
      setActionLoading(false);
    }
  };

  const cancelledCount = applications.filter((a) => a.cancelledAt).length;

  if (loading && applications.length === 0) {
    return (
      <div className="exam-loader">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        <p>Carregando...</p>
      </div>
    );
  }

  return (
    <div className="exam-applications animate-fade-in">
      <div className="exam-section-head">
        <div className="flex items-center gap-3 flex-wrap">
          <h2>Aplicadas</h2>
          <div className="view-mode-toggle">
            <button
              type="button"
              className={`btn-secondary compact ${
                viewMode === "turma" ? "active" : ""
              }`}
              onClick={() => handleViewModeChange("turma")}
              title="Visualizar aplicações gerais por turma"
            >
              <Icon fafa="faUsers" width={12} /> Por Turma
            </button>
            <button
              type="button"
              className={`btn-secondary compact ${
                viewMode === "aluno" ? "active" : ""
              }`}
              onClick={() => handleViewModeChange("aluno")}
              title="Visualizar aplicações específicas por aluno"
            >
              <Icon fafa="faUser" width={12} /> Por Aluno
            </button>
          </div>
        </div>

        <div className="exam-filters">
          <TurmaSelector
            value={selectedTurmaId}
            onChange={handleTurmaChange}
            placeholder={
              viewMode === "aluno" ? "Selecione uma turma..." : "Todas as turmas"
            }
          />
          <StudentSelector
            turmaId={selectedTurmaId}
            value={selectedStudentId}
            onChange={handleStudentChange}
            placeholder={
              viewMode === "aluno" ? "Selecione o aluno..." : "Todos os alunos"
            }
          />
          <div className="flex gap-2 items-center">
            {cancelledCount > 0 && (
              <button
                type="button"
                className={`btn-secondary compact ${
                  !showCancelled ? "active" : ""
                }`}
                onClick={() => setShowCancelled(!showCancelled)}
                title={
                  showCancelled ? "Ocultar removidas" : "Mostrar removidas"
                }
              >
                <Icon
                  fafa={showCancelled ? "faEyeSlash" : "faEye"}
                  width={12}
                />
                {showCancelled ? "Ocultar removidas" : "Mostrar removidas"} (
                {cancelledCount})
              </button>
            )}
            <button
              type="button"
              className="btn-secondary compact"
              onClick={() => loadData(selectedTurmaId, selectedStudentId)}
              title="Atualizar dados"
            >
              <Icon fafa="faRotateRight" width={12} />
            </button>
          </div>
        </div>
      </div>

      <div className="exam-stat-grid four">
        <div className="stat-card">
          <span className="stat-label">Solicitadas</span>
          <span className="stat-value">{totals.requested}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Criadas</span>
          <span className="stat-value">{totals.created}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Concluídas</span>
          <span className="stat-value">{totals.completed}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Removidas</span>
          <span className="stat-value">{totals.removed}</span>
        </div>
      </div>

      {viewMode === "aluno" && !selectedStudentId ? (
        <div className="exam-panel p-10 text-center mt-4">
          <div className="mb-4 flex justify-center opacity-30 text-blue-600">
            <Icon fafa="faUser" width={56} />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            {!selectedTurmaId
              ? "Selecione uma turma para começar"
              : "Selecione um aluno da turma"}
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
            {!selectedTurmaId
              ? "Para ver as provas aplicadas por aluno, primeiro escolha a turma e depois o aluno nos filtros acima."
              : "Turma selecionada! Agora selecione o aluno no campo acima para visualizar todas as provas aplicadas."}
          </p>
        </div>
      ) : (
        <div className="application-layout">
          <div className="application-list exam-panel">
            <div className="exam-panel-header">
              <h3>
                {selectedStudentId ? "Aplicações do Aluno" : "Aplicações"}
              </h3>
            </div>
            <div className="application-list-scroll win11Scroll">
              {selectedStudentId && (
                <button
                  type="button"
                  className={`application-row ${
                    selectedApplicationId === "all" ? "active" : ""
                  }`}
                  onClick={() => setSelectedApplicationId("all")}
                >
                  <div className="flex items-center justify-between">
                    <strong>Todas as Provas</strong>
                    <span
                      className="trace-pill completed"
                      style={{ fontSize: "10px", padding: "2px 6px" }}
                    >
                      {allStudentItems.length}
                    </span>
                  </div>
                  <small>Visão unificada de todas as avaliações</small>
                </button>
              )}

              {visibleApplications.map((application) => {
                const studentItem = selectedStudentId
                  ? (application.items || []).find(
                      (i) => i.userId === selectedStudentId
                    )
                  : null;
                const itemStatus = studentItem
                  ? getSubmissionStatus(studentItem)
                  : "pending";

                return (
                  <button
                    type="button"
                    key={application.id}
                    className={`application-row ${
                      selectedApplicationId === application.id ? "active" : ""
                    }`}
                    onClick={() => setSelectedApplicationId(application.id)}
                  >
                    <div className="flex items-center justify-between">
                      <strong>{formatDateTime(application.createdAt)}</strong>
                      {studentItem && (
                        <span
                          className={`trace-pill ${itemStatus}`}
                          style={{ fontSize: "10px", padding: "1px 6px" }}
                        >
                          {submissionLabels[itemStatus] || itemStatus}
                        </span>
                      )}
                    </div>
                    <span>
                      {studentItem?.examTitle || application.modeLabel}
                    </span>
                    <small>
                      {studentItem
                        ? `Nota: ${studentItem.totalScore ?? "-"} · ${
                            assignmentLabels[studentItem.assignmentStatus] ||
                            studentItem.assignmentStatus
                          }`
                        : `${application.totalCreated} criada${
                            application.totalCreated === 1 ? "" : "s"
                          } · ${application.totalExisting} existente${
                            application.totalExisting === 1 ? "" : "s"
                          }`}
                    </small>
                    {application.cancelledAt && (
                      <em>
                        Removida em {formatDateTime(application.cancelledAt)}
                      </em>
                    )}
                  </button>
                );
              })}

              {visibleApplications.length === 0 && (
                <div className="exam-empty compact">
                  {showCancelled
                    ? "Nenhuma aplicação registrada."
                    : "Nenhuma aplicação ativa."}
                </div>
              )}
            </div>
          </div>

          <div className="application-detail exam-panel">
            <div className="application-detail-head">
              <div>
                <h3>
                  {selectedApplicationId === "all" && currentStudentInfo
                    ? currentStudentInfo.displayName || "Aluno"
                    : selectedApplication
                    ? formatDateTime(selectedApplication.createdAt)
                    : "Aplicação"}
                  {selectedApplicationId === "all" &&
                    currentStudentInfo?.username && (
                      <span className="text-xs text-gray-400 font-normal ml-2">
                        @{currentStudentInfo.username}
                      </span>
                    )}
                </h3>
                <span>
                  {selectedApplicationId === "all"
                    ? `${
                        currentStudentInfo?.turmaName || "Turma"
                      } · Todas as avaliações aplicadas (${
                        allStudentItems.length
                      })`
                    : `${
                        selectedApplication?.appliedBy?.displayName ||
                        "Professor"
                      } · ${selectedApplication?.modeLabel || "-"}`}
                </span>
                {selectedApplication?.cancelledAt && (
                  <span>
                    Removida por{" "}
                    {selectedApplication.cancelledBy?.displayName ||
                      "professor"}{" "}
                    em {formatDateTime(selectedApplication.cancelledAt)}
                  </span>
                )}
              </div>
              <div className="application-actions">
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option value="all">Todos os status</option>
                  <option value="pending">Pendentes</option>
                  <option value="in_progress">Em andamento</option>
                  <option value="completed">Concluídas</option>
                  <option value="removed">Removidas</option>
                  <option value="retained">Mantidas</option>
                  <option value="skipped">Ignoradas</option>
                </select>
                {selectedApplicationId !== "all" && (
                  <button
                    type="button"
                    className="btn-danger"
                    disabled={
                      !selectedApplication ||
                      selectedApplication.cancelledAt ||
                      actionLoading
                    }
                    onClick={handleRemoveApplication}
                  >
                    <Icon fafa="faTrash" width={12} /> Remover
                  </button>
                )}
              </div>
            </div>

            <div className="application-table-wrap win11Scroll">
              <div className="exam-card-list exam-mobile-only">
                {visibleItems.map((item) => {
                  const submissionStatus = getSubmissionStatus(item);
                  return (
                    <article key={item.id} className="exam-mobile-card">
                      <h4>
                        {item.displayName || "Aluno indisponível"}{" "}
                        <span className="text-xs text-gray-400 font-normal">
                          {item.username ? `@${item.username}` : ""}
                        </span>
                      </h4>

                      <div className="text-sm font-bold text-gray-700 mt-1">
                        {item.examTitle || "Prova indisponível"}
                      </div>
                      {item.turmaName && (
                        <div className="text-xs text-gray-400">
                          Turma: {item.turmaName}
                        </div>
                      )}

                      <div className="card-info-row mt-2">
                        <div className="flex flex-col gap-1">
                          <span className="card-label">Submissão</span>
                          <span
                            className={`trace-pill ${submissionStatus}`}
                            style={{
                              width: "fit-content",
                              padding: "2px 6px",
                              fontSize: "10px",
                            }}
                          >
                            {submissionLabels[submissionStatus] || "Ignorada"}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 text-right">
                          <span className="card-label">Nota</span>
                          <span className="card-value text-blue-600 font-bold">
                            {item.totalScore !== undefined
                              ? item.totalScore
                              : "-"}
                          </span>
                        </div>
                      </div>

                      <div className="card-info-row">
                        <div className="flex flex-col gap-1">
                          <span className="card-label">Atribuição</span>
                          <span
                            className={`trace-pill ${item.assignmentStatus}`}
                            style={{
                              width: "fit-content",
                              padding: "2px 6px",
                              fontSize: "10px",
                            }}
                          >
                            {assignmentLabels[item.assignmentStatus] ||
                              item.assignmentStatus}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 text-right">
                          <span className="card-label">Conclusão</span>
                          <span className="card-value font-normal text-xs text-muted">
                            {formatDateTime(item.completedAt)}
                          </span>
                        </div>
                      </div>

                      {item.batchCreatedAt && (
                        <div className="text-[10px] text-gray-400 mt-2 text-right">
                          Aplicada em: {formatDateTime(item.batchCreatedAt)}
                        </div>
                      )}
                    </article>
                  );
                })}
                {visibleItems.length === 0 && (
                  <div className="p-4 text-center text-gray-400 italic">
                    Nenhum registro neste filtro.
                  </div>
                )}
              </div>

              <table className="application-table exam-desktop-table">
                <thead>
                  <tr>
                    <th>Prova</th>
                    {selectedApplicationId === "all" ? (
                      <th>Data Aplicação</th>
                    ) : (
                      <th>Aluno</th>
                    )}
                    <th>Atribuição</th>
                    <th>Submissão</th>
                    <th style={{ textAlign: "center" }}>Nota</th>
                    <th>Conclusão</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleItems.map((item) => {
                    const submissionStatus = getSubmissionStatus(item);
                    return (
                      <tr key={item.id}>
                        <td>
                          <strong>
                            {item.examTitle || "Prova indisponível"}
                          </strong>
                          <small>{item.turmaName || "Sem turma"}</small>
                        </td>
                        {selectedApplicationId === "all" ? (
                          <td>
                            <strong>
                              {formatDateTime(
                                item.batchCreatedAt || item.createdAt
                              )}
                            </strong>
                            <small>
                              {item.appliedBy?.displayName
                                ? `Por ${item.appliedBy.displayName}`
                                : "Aplicação"}
                            </small>
                          </td>
                        ) : (
                          <td>
                            <strong>
                              {item.displayName || "Aluno indisponível"}
                            </strong>
                            <small>
                              {item.username ? `@${item.username}` : "-"}
                            </small>
                          </td>
                        )}
                        <td>
                          <span
                            className={`trace-pill ${item.assignmentStatus}`}
                          >
                            {assignmentLabels[item.assignmentStatus] ||
                              item.assignmentStatus}
                          </span>
                          <small>{item.reason}</small>
                          {item.removalStatus !== "active" && (
                            <small>{item.removalReason}</small>
                          )}
                        </td>
                        <td>
                          <span className={`trace-pill ${submissionStatus}`}>
                            {submissionLabels[submissionStatus] || "Ignorada"}
                          </span>
                        </td>
                        <td
                          className="font-bold text-blue-600"
                          style={{ textAlign: "center" }}
                        >
                          {item.totalScore !== undefined ? item.totalScore : "-"}
                        </td>
                        <td>{formatDateTime(item.completedAt)}</td>
                      </tr>
                    );
                  })}
                  {visibleItems.length === 0 && (
                    <tr>
                      <td colSpan={6}>
                        <div className="exam-empty compact">
                          Nenhum registro neste filtro.
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {confirmModal && (
        <div className="question-modal-backdrop" role="presentation">
          <div
            className="question-modal animate-scale-up"
            role="dialog"
            aria-modal="true"
            style={{ maxWidth: 420 }}
          >
            <div className="question-modal-head">
              <h3>{confirmModal.title}</h3>
            </div>
            <div style={{ padding: 20 }}>
              <p style={{ marginBottom: 20, lineHeight: 1.6 }}>
                {confirmModal.message}
              </p>
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={confirmModal.onCancel}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={confirmModal.onConfirm}
                >
                  Confirmar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
