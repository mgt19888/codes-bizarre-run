"use client";

import { useId, useMemo, useState } from "react";
import type { UiStrings } from "@/lib/ui-strings";
import { formatMessage } from "@/lib/ui-strings";
import { renderInline } from "./RichText";

type Row = { cells: string[]; status?: string; sourceUrl?: string };
type StatusKey = "all" | "working" | "expired" | "unconfirmed";

const MAX_QUERY = 64;

function inferStatus(row: Row): StatusKey {
  const declared = String(row.status ?? "").toLowerCase();
  if (declared === "working" || declared === "expired" || declared === "unconfirmed") return declared;
  const cell = String(row.cells?.[1] ?? "").toLowerCase();
  if (cell.includes("working")) return "working";
  if (cell.includes("expired")) return "expired";
  return "unconfirmed";
}

export function CodesTableTool({
  columns,
  rows,
  t,
}: {
  columns: string[];
  rows: Row[];
  t: UiStrings;
}) {
  const searchId = useId();
  const statusId = useId();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusKey>("all");
  const [tooLong, setTooLong] = useState(false);
  const [engaged, setEngaged] = useState(false);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (status !== "all" && inferStatus(row) !== status) return false;
      if (!needle) return true;
      return (row.cells ?? []).join(" ").toLowerCase().includes(needle);
    });
  }, [rows, query, status]);

  const active = query.trim().length > 0 || status !== "all";
  const state = engaged || active ? "success" : "idle";
  const total = rows.length;
  const shown = visible.length;
  const statusLabels: Record<string, string> = {
    working: t.statusWorking,
    expired: t.statusExpired,
    unconfirmed: t.statusUnconfirmed,
  };
  const countText =
    shown === 1
      ? t.rowCountOne
      : formatMessage(t.rowCountMany, { count: shown });

  return (
    <div
      className="scoreboard-tool"
      data-capability="codes-table"
      data-operation="filter"
      data-state={state}
    >
      <form
        className="scoreboard-controls"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          setEngaged(true);
        }}
      >
        <div className="field">
          <label htmlFor={searchId}>{t.searchLabel}</label>
          <input
            id={searchId}
            type="search"
            data-query="codes-table"
            value={query}
            maxLength={MAX_QUERY}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={tooLong ? true : undefined}
            aria-describedby={tooLong ? `${searchId}-error` : undefined}
            onChange={(event) => {
              const next = event.target.value;
              setTooLong(next.length > MAX_QUERY);
              setQuery(next.slice(0, MAX_QUERY));
              setEngaged(true);
            }}
          />
          {tooLong ? (
            <p className="field-error" id={`${searchId}-error`} role="alert">
              {t.searchTooLong}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor={statusId}>{t.statusLabel}</label>
          <select
            id={statusId}
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as StatusKey);
              setEngaged(true);
            }}
          >
            <option value="all">{t.statusAll}</option>
            <option value="working">{t.statusWorking}</option>
            <option value="expired">{t.statusExpired}</option>
            <option value="unconfirmed">{t.statusUnconfirmed}</option>
          </select>
        </div>
        <button type="submit" className="ss-primary scoreboard-submit" data-jtbd-action="filter">
          {t.filterSubmit}
        </button>
      </form>

      <div className="result-area" data-tool-output data-state={state} aria-live="polite">
        <p className="result-meta">
          {active ? formatMessage(t.codesLoaded, { shown, total }) : countText}
        </p>
        {shown > 0 ? (
          <div className="table-scroll">
            <table className="codes-table">
              <thead>
                <tr>
                  {columns.map((column, i) => (
                    <th key={i} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((row, rowIndex) => {
                  const rowStatus = inferStatus(row);
                  return (
                    <tr key={rowIndex}>
                      {(row.cells ?? []).map((cell, cellIndex) => {
                        const label = columns[cellIndex] ?? "";
                        if (cellIndex === 1) {
                          return (
                            <td key={cellIndex} data-label={label}>
                              <span className="status" data-status={rowStatus}>
                                {statusLabels[rowStatus] ?? cell}
                              </span>
                            </td>
                          );
                        }
                        if (cellIndex === 0) {
                          return (
                            <td key={cellIndex} data-label={label}>
                              <span className="code-text">{renderInline(cell)}</span>
                            </td>
                          );
                        }
                        const isSourceCell =
                          Boolean(row.sourceUrl) &&
                          cellIndex === (row.cells?.length ?? 0) - 1 &&
                          /^source$/i.test(label.trim()) &&
                          !/\]\(https?:\/\//.test(cell);
                        if (isSourceCell) {
                          return (
                            <td key={cellIndex} data-label={label}>
                              <a
                                href={row.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {renderInline(cell)}
                              </a>
                            </td>
                          );
                        }
                        return (
                          <td key={cellIndex} data-label={label}>
                            <span>{renderInline(cell)}</span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-actions">
            <p className="empty-state">{total === 0 ? t.emptyNoRows : t.emptyNoMatch}</p>
            {active ? (
              <button
                type="button"
                className="ss-secondary scoreboard-clear"
                onClick={() => {
                  setQuery("");
                  setStatus("all");
                  setTooLong(false);
                  setEngaged(false);
                }}
              >
                {t.clearSearch}
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
