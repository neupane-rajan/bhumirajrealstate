'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Route, Trash2 } from 'lucide-react';
import {
  PlotLayoutMap,
  type PlotItem,
  type PlotLayoutRow,
  type PlotStatus,
} from './PlotLayoutMap';

interface AdminPlotBuilderProps {
  plots: PlotItem[];
  layout: PlotLayoutRow[];
  onChange: (plots: PlotItem[], layout: PlotLayoutRow[]) => void;
}

export function AdminPlotBuilder({
  plots,
  layout,
  onChange,
}: AdminPlotBuilderProps) {
  const [roadLabel, setRoadLabel] = useState('20 ft Main Road');

  function nextPlotId() {
    return Math.max(0, ...plots.map((p) => p.id)) + 1;
  }

  function addPlotRow() {
    const id = nextPlotId();
    const rowLetter = String.fromCharCode(
      65 + layout.filter((r) => r.type === 'plots').length
    );
    const newPlot: PlotItem = {
      id,
      plotNumber: `${rowLetter}-1`,
      area: 5,
      areaUnit: 'Dhur',
      price: null,
      status: 'AVAILABLE',
    };
    onChange([...plots, newPlot], [...layout, { type: 'plots', plotIds: [id] }]);
  }

  function addRoadRow() {
    const label = roadLabel.trim() || '20 ft Road';
    onChange(plots, [
      ...layout,
      { type: 'road', labelEn: label, labelNe: label },
    ]);
  }

  function addPlotToRow(rowIndex: number) {
    const row = layout[rowIndex];
    if (!row || row.type !== 'plots') return;

    const plotRowsBefore = layout
      .slice(0, rowIndex)
      .filter((r) => r.type === 'plots').length;
    const rowLetter = String.fromCharCode(65 + plotRowsBefore);
    const id = nextPlotId();
    const newPlot: PlotItem = {
      id,
      plotNumber: `${rowLetter}-${row.plotIds.length + 1}`,
      area: 5,
      areaUnit: 'Dhur',
      price: null,
      status: 'AVAILABLE',
    };

    const nextLayout = layout.map((r, i) =>
      i === rowIndex && r.type === 'plots'
        ? { ...r, plotIds: [...r.plotIds, id] }
        : r
    );
    onChange([...plots, newPlot], nextLayout);
  }

  function updatePlot(id: number, patch: Partial<PlotItem>) {
    onChange(
      plots.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      layout
    );
  }

  function removePlot(rowIndex: number, plotId: number) {
    const nextLayout = layout.map((r, i) =>
      i === rowIndex && r.type === 'plots'
        ? { ...r, plotIds: r.plotIds.filter((id) => id !== plotId) }
        : r
    );
    onChange(
      plots.filter((p) => p.id !== plotId),
      nextLayout
    );
  }

  function moveRow(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= layout.length) return;
    const next = [...layout];
    const tmp = next[index];
    next[index] = next[target];
    next[target] = tmp;
    onChange(plots, next);
  }

  function deleteRow(index: number) {
    const row = layout[index];
    if (row.type === 'plots') {
      const removed = new Set(row.plotIds);
      onChange(
        plots.filter((p) => !removed.has(p.id)),
        layout.filter((_, i) => i !== index)
      );
    } else {
      onChange(
        plots,
        layout.filter((_, i) => i !== index)
      );
    }
  }

  function updateRoadLabel(index: number, label: string) {
    onChange(
      plots,
      layout.map((r, i) =>
        i === index && r.type === 'road'
          ? { ...r, labelEn: label, labelNe: label }
          : r
      )
    );
  }

  function loadTemplate() {
    const samplePlots: PlotItem[] = [
      { id: 1, plotNumber: 'A-1', area: 5, areaUnit: 'Dhur', price: 2500000, status: 'AVAILABLE' },
      { id: 2, plotNumber: 'A-2', area: 5, areaUnit: 'Dhur', price: 2500000, status: 'AVAILABLE' },
      { id: 3, plotNumber: 'A-3', area: 5, areaUnit: 'Dhur', price: 2500000, status: 'RESERVED' },
      { id: 4, plotNumber: 'B-1', area: 6, areaUnit: 'Dhur', price: null, status: 'AVAILABLE' },
      { id: 5, plotNumber: 'B-2', area: 6, areaUnit: 'Dhur', price: null, status: 'SOLD' },
    ];
    const sampleLayout: PlotLayoutRow[] = [
      { type: 'plots', plotIds: [1, 2, 3] },
      { type: 'road', labelEn: '20 ft Main Road', labelNe: '२० फिट मुख्य सडक' },
      { type: 'plots', plotIds: [4, 5] },
    ];
    onChange(samplePlots, sampleLayout);
  }

  const plotMap = new Map(plots.map((p) => [p.id, p]));

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#1a1a1a]">
            Plot Layout Builder (Optional)
          </h3>
          <p className="text-xs text-slate-500">
            Add rows of plots and roads below — or leave empty and add plots later.
          </p>
        </div>

        {layout.length === 0 && (
          <button
            type="button"
            onClick={loadTemplate}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#1a1a1a]"
          >
            Load quick template
          </button>
        )}
      </div>

      {/* Simple Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={addPlotRow}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1a1a1a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#c40016]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Plot Row
        </button>

        <div className="flex items-center gap-1.5">
          <input
            type="text"
            value={roadLabel}
            onChange={(e) => setRoadLabel(e.target.value)}
            placeholder="Road name (e.g. 20 ft Road)"
            className="w-40 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          />
          <button
            type="button"
            onClick={addRoadRow}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4f5662] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3a404a]"
          >
            <Route className="h-3.5 w-3.5" />
            Add Road
          </button>
        </div>
      </div>

      {/* Empty State */}
      {layout.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500">
          No plots added yet. You can save this Plot Project now and add plots later,
          or click <strong>Add Plot Row</strong> above.
        </div>
      ) : (
        <div className="space-y-2.5">
          {layout.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="rounded-xl border border-slate-200 bg-white p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                {row.type === 'road' ? (
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#4f5662] px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                      Road
                    </span>
                    <input
                      type="text"
                      value={row.labelEn}
                      onChange={(e) => updateRoadLabel(rowIndex, e.target.value)}
                      className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-[#1a1a1a]"
                    />
                  </div>
                ) : (
                  <span className="text-xs font-semibold text-slate-700">
                    Plot Row ({row.plotIds.length})
                  </span>
                )}

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveRow(rowIndex, -1)}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    title="Move up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveRow(rowIndex, 1)}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    title="Move down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  {row.type === 'plots' && (
                    <button
                      type="button"
                      onClick={() => addPlotToRow(rowIndex)}
                      className="ml-1 inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      <Plus className="h-3 w-3" /> Add Plot
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteRow(rowIndex)}
                    className="ml-1 rounded p-1 text-red-500 hover:bg-red-50"
                    title="Delete row"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {row.type === 'plots' && (
                <div className="mt-2.5 space-y-2">
                  {row.plotIds.map((pid) => {
                    const p = plotMap.get(pid);
                    if (!p) return null;
                    return (
                      <div
                        key={pid}
                        className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs"
                      >
                        <input
                          type="text"
                          value={p.plotNumber}
                          onChange={(e) =>
                            updatePlot(p.id, { plotNumber: e.target.value })
                          }
                          placeholder="Plot #"
                          className="w-16 rounded border border-slate-300 bg-white px-2 py-1 font-semibold"
                        />
                        <input
                          type="number"
                          step="0.5"
                          value={p.area ?? ''}
                          onChange={(e) =>
                            updatePlot(p.id, {
                              area: e.target.value ? Number(e.target.value) : null,
                            })
                          }
                          placeholder="Dhur"
                          className="w-16 rounded border border-slate-300 bg-white px-2 py-1"
                        />
                        <input
                          type="number"
                          value={p.price ?? ''}
                          onChange={(e) =>
                            updatePlot(p.id, {
                              price: e.target.value ? Number(e.target.value) : null,
                            })
                          }
                          placeholder="Price (opt.)"
                          className="w-28 rounded border border-slate-300 bg-white px-2 py-1"
                        />
                        <div className="flex rounded-md border border-slate-300 bg-white p-0.5">
                          {(
                            [
                              ['AVAILABLE', 'Available', 'bg-[#128c4b] text-white'],
                              ['RESERVED', 'Booked', 'bg-[#c2590a] text-white'],
                              ['SOLD', 'Sold', 'bg-[#5a6270] text-white'],
                            ] as const
                          ).map(([val, label, activeCls]) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() =>
                                updatePlot(p.id, { status: val as PlotStatus })
                              }
                              className={`rounded px-2 py-0.5 text-[10px] font-semibold transition ${
                                p.status === val
                                  ? activeCls
                                  : 'text-slate-500 hover:bg-slate-100'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => removePlot(rowIndex, pid)}
                          className="ml-auto text-red-500 hover:text-red-700"
                          title="Remove plot"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Live Preview when user has added plots or roads */}
      {plots.length > 0 && (
        <div className="pt-2">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[#c40016]">
            Live Preview
          </p>
          <PlotLayoutMap
            propertyTitle="Plot Project"
            plots={plots}
            layout={layout}
          />
        </div>
      )}
    </div>
  );
}
