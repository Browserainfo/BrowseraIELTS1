/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Compass,
  GitBranch,
  Maximize2,
  RefreshCw,
  X,
} from 'lucide-react';
import {
  MapZonePosition,
  WritingBarChartVisual,
  WritingFlowChartVisual,
  WritingLineGraphVisual,
  WritingMapFeature,
  WritingMapVisual,
  WritingMixedChartsVisual,
  WritingPieChartVisual,
  WritingProcessDiagramVisual,
  WritingTableVisual,
  WritingTask,
  WritingVisualData,
} from '../../types';

export type ExamContrastTheme = 'standard' | 'yellow_black' | 'blue_black';

interface AcademicWritingVisualProps {
  task: WritingTask;
  contrastTheme?: ExamContrastTheme;
}

const DEFAULT_PALETTE = [
  '#0f172a',
  '#0284c7',
  '#d97706',
  '#059669',
  '#dc2626',
  '#7c3aed',
];

function computeNiceMax(rawMax: number): number {
  if (rawMax <= 0) return 10;
  if (rawMax <= 5) return Math.ceil(rawMax);
  if (rawMax <= 10) return 10;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawMax)));
  const norm = rawMax / magnitude;
  let nice = 10;
  if (norm <= 1.2) nice = 1.2;
  else if (norm <= 1.5) nice = 1.5;
  else if (norm <= 2) nice = 2;
  else if (norm <= 2.5) nice = 2.5;
  else if (norm <= 3) nice = 3;
  else if (norm <= 4) nice = 4;
  else if (norm <= 5) nice = 5;
  else if (norm <= 6) nice = 6;
  else if (norm <= 8) nice = 8;
  return nice * magnitude;
}

function formatAxisTick(value: number): string {
  if (Math.abs(value) >= 1000) {
    return value.toLocaleString('en-US', { maximumFractionDigits: 1 });
  }
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function formatDataValue(value: number, unit: string): string {
  const formatted = Number.isInteger(value)
    ? value.toLocaleString('en-US')
    : value.toLocaleString('en-US', { maximumFractionDigits: 1 });
  const trimmedUnit = unit.trim();
  if (!trimmedUnit) return formatted;
  if (trimmedUnit === '%' || trimmedUnit === '°C' || trimmedUnit === 'g' || trimmedUnit === 'h' || trimmedUnit === 'k') {
    return `${formatted}${trimmedUnit}`;
  }
  return `${formatted}${unit.startsWith(' ') ? unit : ` ${trimmedUnit}`}`;
}

function wrapLabelLines(label: string, maxChars = 15): string[] {
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if (!current) {
      current = w;
    } else if ((current + ' ' + w).length <= maxChars) {
      current += ' ' + w;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function getThemeColors(contrastTheme: ExamContrastTheme) {
  if (contrastTheme === 'yellow_black') {
    return {
      cardBg: 'bg-zinc-950 border-yellow-400 text-yellow-200',
      subBg: 'bg-zinc-900 border-yellow-500/60',
      titleText: 'text-yellow-300',
      mutedText: 'text-yellow-100/80',
      svgBg: '#09090b',
      axisStroke: '#facc15',
      gridStroke: '#422006',
      tickText: '#fef08a',
      tableHeader: 'bg-zinc-900 text-yellow-300 border-yellow-500/60',
      tableRowEven: 'bg-zinc-950',
      tableRowOdd: 'bg-zinc-900/70',
      tableCellBorder: 'border-yellow-500/30',
      btnClass: 'bg-zinc-900 hover:bg-zinc-800 text-yellow-300 border-yellow-400',
    };
  }
  if (contrastTheme === 'blue_black') {
    return {
      cardBg: 'bg-slate-950 border-sky-400 text-sky-100',
      subBg: 'bg-slate-900 border-sky-500/60',
      titleText: 'text-sky-200',
      mutedText: 'text-sky-200/80',
      svgBg: '#020617',
      axisStroke: '#38bdf8',
      gridStroke: '#1e293b',
      tickText: '#bae6fd',
      tableHeader: 'bg-slate-900 text-sky-200 border-sky-500/60',
      tableRowEven: 'bg-slate-950',
      tableRowOdd: 'bg-slate-900/70',
      tableCellBorder: 'border-sky-500/30',
      btnClass: 'bg-slate-900 hover:bg-slate-800 text-sky-200 border-sky-400',
    };
  }
  return {
    cardBg: 'bg-white border-slate-200 text-slate-900',
    subBg: 'bg-slate-50/90 border-slate-200',
    titleText: 'text-slate-900',
    mutedText: 'text-slate-600',
    svgBg: '#ffffff',
    axisStroke: '#475569',
    gridStroke: '#e2e8f0',
    tickText: '#334155',
    tableHeader: 'bg-slate-100 text-slate-900 border-slate-300',
    tableRowEven: 'bg-white',
    tableRowOdd: 'bg-slate-50/80',
    tableCellBorder: 'border-slate-200',
    btnClass: 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300',
  };
}

// ============================================================
// 1. BAR CHART RENDERER (Vertical/Horizontal, Grouped/Stacked)
// ============================================================
const BarChartRenderer: React.FC<{
  visual: WritingBarChartVisual;
  contrastTheme: ExamContrastTheme;
  isZoomed?: boolean;
}> = ({ visual, contrastTheme, isZoomed }) => {
  const theme = getThemeColors(contrastTheme);
  const isHorizontal = visual.orientation === 'horizontal';
  const isStacked = Boolean(visual.stacked);

  const rawMax = isStacked
    ? Math.max(
        ...visual.categories.map((_, idx) =>
          visual.series.reduce((sum, s) => sum + (s.values[idx] ?? 0), 0)
        )
      )
    : Math.max(...visual.series.flatMap((s) => s.values));

  const maxVal = visual.yMax && visual.yMax >= rawMax ? visual.yMax : computeNiceMax(rawMax);
  const tickCount = 5;
  const ticks = Array.from({ length: tickCount + 1 }, (_, i) => (maxVal / tickCount) * i);

  if (isHorizontal) {
    const svgW = 680;
    const margin = { top: 20, right: 56, bottom: 44, left: 185 };
    const rowHeight = Math.max(40, Math.min(54, Math.floor(230 / Math.max(1, visual.categories.length))));
    const plotH = visual.categories.length * rowHeight;
    const svgH = margin.top + plotH + margin.bottom;
    const plotW = svgW - margin.left - margin.right;

    return (
      <div className="space-y-3">
        {visual.series.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            {visual.series.map((s, idx) => (
              <div key={s.name} className="flex items-center gap-1.5 font-medium">
                <span
                  className="w-3 h-3 rounded-xs shrink-0 border border-black/15"
                  style={{ backgroundColor: s.color || DEFAULT_PALETTE[idx % DEFAULT_PALETTE.length] }}
                />
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        )}

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full h-auto block select-none"
          role="img"
          aria-label={visual.title}
        >
          <rect x={0} y={0} width={svgW} height={svgH} fill={theme.svgBg} rx={8} />

          {/* Vertical gridlines */}
          {ticks.map((tickVal, idx) => {
            const x = margin.left + (tickVal / maxVal) * plotW;
            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={margin.top}
                  x2={x}
                  y2={margin.top + plotH}
                  stroke={theme.gridStroke}
                  strokeDasharray={idx === 0 ? undefined : '3 3'}
                />
                <text
                  x={x}
                  y={margin.top + plotH + 18}
                  textAnchor="middle"
                  fontSize={11}
                  fill={theme.tickText}
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatAxisTick(tickVal)}
                </text>
              </g>
            );
          })}

          {/* Axis lines */}
          <line
            x1={margin.left}
            y1={margin.top}
            x2={margin.left}
            y2={margin.top + plotH}
            stroke={theme.axisStroke}
            strokeWidth={1.25}
          />
          <line
            x1={margin.left}
            y1={margin.top + plotH}
            x2={margin.left + plotW}
            y2={margin.top + plotH}
            stroke={theme.axisStroke}
            strokeWidth={1.25}
          />

          {/* Bars */}
          {visual.categories.map((cat, catIdx) => {
            const rowTop = margin.top + catIdx * rowHeight;
            const labelLines = wrapLabelLines(cat, 24);
            const barCenterY = rowTop + rowHeight / 2;

            if (isStacked) {
              let xCursor = margin.left;
              const barH = Math.min(24, rowHeight * 0.56);
              return (
                <g key={cat}>
                  {labelLines.map((line, li) => (
                    <text
                      key={li}
                      x={margin.left - 10}
                      y={barCenterY + (li - (labelLines.length - 1) / 2) * 13 + 4}
                      textAnchor="end"
                      fontSize={11.5}
                      fontWeight={600}
                      fill={theme.tickText}
                    >
                      {line}
                    </text>
                  ))}
                  {visual.series.map((s, sIdx) => {
                    const val = s.values[catIdx] ?? 0;
                    const w = (val / maxVal) * plotW;
                    const rectX = xCursor;
                    xCursor += w;
                    const color = s.color || DEFAULT_PALETTE[sIdx % DEFAULT_PALETTE.length];
                    return (
                      <g key={s.name}>
                        <rect
                          x={rectX}
                          y={barCenterY - barH / 2}
                          width={Math.max(0, w)}
                          height={barH}
                          fill={color}
                          stroke={theme.svgBg}
                          strokeWidth={1}
                        >
                          <title>{`${cat} — ${s.name}: ${formatDataValue(val, visual.unit)}`}</title>
                        </rect>
                        {w >= 34 && (
                          <text
                            x={rectX + w / 2}
                            y={barCenterY + 4}
                            textAnchor="middle"
                            fontSize={10.5}
                            fontWeight={700}
                            fill="#ffffff"
                            style={{ fontVariantNumeric: 'tabular-nums' }}
                          >
                            {formatDataValue(val, visual.unit)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            }

            const nSeries = visual.series.length;
            const innerPad = 6;
            const barH = Math.min(24, (rowHeight - innerPad * 2) / Math.max(1, nSeries));
            const groupH = barH * nSeries;
            const groupTop = rowTop + (rowHeight - groupH) / 2;

            return (
              <g key={cat}>
                {labelLines.map((line, li) => (
                  <text
                    key={li}
                    x={margin.left - 10}
                    y={barCenterY + (li - (labelLines.length - 1) / 2) * 13 + 4}
                    textAnchor="end"
                    fontSize={11.5}
                    fontWeight={600}
                    fill={theme.tickText}
                  >
                    {line}
                  </text>
                ))}
                {visual.series.map((s, sIdx) => {
                  const val = s.values[catIdx] ?? 0;
                  const w = (val / maxVal) * plotW;
                  const y = groupTop + sIdx * barH;
                  const color = s.color || DEFAULT_PALETTE[sIdx % DEFAULT_PALETTE.length];
                  return (
                    <g key={s.name}>
                      <rect
                        x={margin.left}
                        y={y + 1}
                        width={Math.max(0, w)}
                        height={Math.max(4, barH - 2)}
                        fill={color}
                        rx={3}
                      >
                        <title>{`${cat} — ${s.name}: ${formatDataValue(val, visual.unit)}`}</title>
                      </rect>
                      <text
                        x={margin.left + w + 6}
                        y={y + barH / 2 + 4}
                        textAnchor="start"
                        fontSize={11}
                        fontWeight={700}
                        fill={theme.tickText}
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        {formatDataValue(val, visual.unit)}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {visual.unit && (
            <text
              x={margin.left + plotW}
              y={margin.top + plotH + 34}
              textAnchor="end"
              fontSize={10.5}
              fontWeight={600}
              fill={theme.tickText}
            >
              Scale unit: {visual.unit.trim()}
            </text>
          )}
        </svg>
      </div>
    );
  }

  // Vertical Grouped / Stacked Bar Chart
  const svgW = 680;
  const maxLines = Math.max(...visual.categories.map((c) => wrapLabelLines(c, 13).length));
  const margin = {
    top: 26,
    right: 22,
    bottom: 26 + maxLines * 14,
    left: 56,
  };
  const plotH = isZoomed ? 270 : 225;
  const svgH = margin.top + plotH + margin.bottom;
  const plotW = svgW - margin.left - margin.right;
  const slotW = plotW / Math.max(1, visual.categories.length);

  return (
    <div className="space-y-3">
      {visual.series.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          {visual.series.map((s, idx) => (
            <div key={s.name} className="flex items-center gap-1.5 font-medium">
              <span
                className="w-3 h-3 rounded-xs shrink-0 border border-black/15"
                style={{ backgroundColor: s.color || DEFAULT_PALETTE[idx % DEFAULT_PALETTE.length] }}
              />
              <span>{s.name}</span>
            </div>
          ))}
        </div>
      )}

      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="w-full h-auto block select-none"
        role="img"
        aria-label={visual.title}
      >
        <rect x={0} y={0} width={svgW} height={svgH} fill={theme.svgBg} rx={8} />

        {/* Horizontal gridlines + Y ticks */}
        {ticks.map((tickVal, idx) => {
          const y = margin.top + plotH - (tickVal / maxVal) * plotH;
          return (
            <g key={idx}>
              <line
                x1={margin.left}
                y1={y}
                x2={margin.left + plotW}
                y2={y}
                stroke={theme.gridStroke}
                strokeDasharray={idx === 0 ? undefined : '3 3'}
              />
              <text
                x={margin.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize={11}
                fill={theme.tickText}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {formatAxisTick(tickVal)}
              </text>
            </g>
          );
        })}

        {/* Y-axis label */}
        {visual.unit && (
          <text
            x={14}
            y={margin.top + plotH / 2}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill={theme.tickText}
            transform={`rotate(-90, 14, ${margin.top + plotH / 2})`}
          >
            {visual.unit.trim()}
          </text>
        )}

        {/* Axes */}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={margin.top + plotH}
          stroke={theme.axisStroke}
          strokeWidth={1.25}
        />
        <line
          x1={margin.left}
          y1={margin.top + plotH}
          x2={margin.left + plotW}
          y2={margin.top + plotH}
          stroke={theme.axisStroke}
          strokeWidth={1.25}
        />

        {/* Bars */}
        {visual.categories.map((cat, catIdx) => {
          const slotLeft = margin.left + catIdx * slotW;
          const centerX = slotLeft + slotW / 2;
          const lines = wrapLabelLines(cat, 14);
          const nSeries = visual.series.length;

          if (isStacked) {
            const barW = Math.min(54, slotW * 0.56);
            let currentTop = margin.top + plotH;
            return (
              <g key={cat}>
                {visual.series.map((s, sIdx) => {
                  const val = s.values[catIdx] ?? 0;
                  const barH = (val / maxVal) * plotH;
                  currentTop -= barH;
                  const color = s.color || DEFAULT_PALETTE[sIdx % DEFAULT_PALETTE.length];
                  return (
                    <g key={s.name}>
                      <rect
                        x={centerX - barW / 2}
                        y={currentTop}
                        width={barW}
                        height={Math.max(0, barH)}
                        fill={color}
                        stroke={theme.svgBg}
                        strokeWidth={1}
                      >
                        <title>{`${cat} — ${s.name}: ${formatDataValue(val, visual.unit)}`}</title>
                      </rect>
                      {barH >= 18 && (
                        <text
                          x={centerX}
                          y={currentTop + barH / 2 + 4}
                          textAnchor="middle"
                          fontSize={10}
                          fontWeight={700}
                          fill="#ffffff"
                          style={{ fontVariantNumeric: 'tabular-nums' }}
                        >
                          {formatAxisTick(val)}
                        </text>
                      )}
                    </g>
                  );
                })}
                {lines.map((line, li) => (
                  <text
                    key={li}
                    x={centerX}
                    y={margin.top + plotH + 16 + li * 13}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={600}
                    fill={theme.tickText}
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          }

          const groupMaxW = slotW * 0.78;
          const barGap = nSeries > 1 ? 3 : 0;
          const barW = Math.min(34, (groupMaxW - barGap * (nSeries - 1)) / Math.max(1, nSeries));
          const actualGroupW = barW * nSeries + barGap * (nSeries - 1);
          const groupStartX = centerX - actualGroupW / 2;
          const showTopValues = nSeries * visual.categories.length <= 16;

          return (
            <g key={cat}>
              {visual.series.map((s, sIdx) => {
                const val = s.values[catIdx] ?? 0;
                const barH = (val / maxVal) * plotH;
                const x = groupStartX + sIdx * (barW + barGap);
                const y = margin.top + plotH - barH;
                const color = s.color || DEFAULT_PALETTE[sIdx % DEFAULT_PALETTE.length];
                return (
                  <g key={s.name}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={Math.max(0, barH)}
                      fill={color}
                      rx={2.5}
                    >
                      <title>{`${cat} — ${s.name}: ${formatDataValue(val, visual.unit)}`}</title>
                    </rect>
                    {showTopValues && val > 0 && (
                      <text
                        x={x + barW / 2}
                        y={y - 5}
                        textAnchor="middle"
                        fontSize={10}
                        fontWeight={700}
                        fill={theme.tickText}
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        {formatAxisTick(val)}
                      </text>
                    )}
                  </g>
                );
              })}

              {lines.map((line, li) => (
                <text
                  key={li}
                  x={centerX}
                  y={margin.top + plotH + 16 + li * 13}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={600}
                  fill={theme.tickText}
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ============================================================
// 2. LINE GRAPH RENDERER (Multi-Series + Hover Column Readout)
// ============================================================
const LineGraphRenderer: React.FC<{
  visual: WritingLineGraphVisual;
  contrastTheme: ExamContrastTheme;
  isZoomed?: boolean;
}> = ({ visual, contrastTheme, isZoomed }) => {
  const theme = getThemeColors(contrastTheme);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const allValues = visual.series.flatMap((s) => s.values);
  const rawMin = visual.yMin ?? 0;
  const rawMax = visual.yMax ?? computeNiceMax(Math.max(...allValues));
  const yMin = Math.min(rawMin, ...allValues);
  const yMax = Math.max(rawMax, ...allValues);
  const yRange = Math.max(1e-6, yMax - yMin);

  const tickCount = 5;
  const yTicks = Array.from({ length: tickCount + 1 }, (_, i) => yMin + (yRange / tickCount) * i);

  const svgW = 680;
  const margin = { top: 24, right: 28, bottom: 42, left: 60 };
  const plotH = isZoomed ? 275 : 225;
  const svgH = margin.top + plotH + margin.bottom;
  const plotW = svgW - margin.left - margin.right;

  const getX = (idx: number) => {
    if (visual.xLabels.length <= 1) return margin.left + plotW / 2;
    return margin.left + (idx / (visual.xLabels.length - 1)) * plotW;
  };
  const getY = (val: number) => margin.top + plotH - ((val - yMin) / yRange) * plotH;

  const activeIdx = hoveredIdx;

  return (
    <div className="space-y-2.5">
      {/* Series Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs">
        {visual.series.map((s, idx) => {
          const color = s.color || DEFAULT_PALETTE[idx % DEFAULT_PALETTE.length];
          return (
            <div key={s.name} className="flex items-center gap-1.5 font-medium">
              <svg width={20} height={8} className="shrink-0">
                <line
                  x1={0}
                  y1={4}
                  x2={20}
                  y2={4}
                  stroke={color}
                  strokeWidth={2.5}
                  strokeDasharray={s.dashed ? '4 3' : undefined}
                />
                <circle cx={10} cy={4} r={2.5} fill={color} />
              </svg>
              <span>{s.name}</span>
            </div>
          );
        })}
      </div>

      {/* Main SVG Line Plot */}
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="w-full h-auto block select-none"
        role="img"
        aria-label={visual.title}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        <rect x={0} y={0} width={svgW} height={svgH} fill={theme.svgBg} rx={8} />

        {/* Horizontal gridlines + Y ticks */}
        {yTicks.map((t, idx) => {
          const y = getY(t);
          return (
            <g key={idx}>
              <line
                x1={margin.left}
                y1={y}
                x2={margin.left + plotW}
                y2={y}
                stroke={theme.gridStroke}
                strokeDasharray={idx === 0 ? undefined : '3 3'}
              />
              <text
                x={margin.left - 10}
                y={y + 4}
                textAnchor="end"
                fontSize={11}
                fill={theme.tickText}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {formatAxisTick(t)}
              </text>
            </g>
          );
        })}

        {/* Vertical guide lines for each X label */}
        {visual.xLabels.map((lbl, idx) => {
          const x = getX(idx);
          const isActive = activeIdx === idx;
          return (
            <g key={lbl}>
              <line
                x1={x}
                y1={margin.top}
                x2={x}
                y2={margin.top + plotH}
                stroke={isActive ? theme.axisStroke : theme.gridStroke}
                strokeWidth={isActive ? 1.5 : 0.75}
                strokeDasharray={isActive ? '4 2' : '2 4'}
                opacity={isActive ? 0.9 : 0.7}
              />
              <text
                x={x}
                y={margin.top + plotH + 22}
                textAnchor="middle"
                fontSize={11.5}
                fontWeight={isActive ? 800 : 600}
                fill={theme.tickText}
              >
                {lbl}
              </text>
            </g>
          );
        })}

        {/* Y-Axis Unit Label */}
        {visual.unit && (
          <text
            x={15}
            y={margin.top + plotH / 2}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill={theme.tickText}
            transform={`rotate(-90, 15, ${margin.top + plotH / 2})`}
          >
            {visual.unit.trim()}
          </text>
        )}

        {/* Axis Border Lines */}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={margin.top + plotH}
          stroke={theme.axisStroke}
          strokeWidth={1.3}
        />
        <line
          x1={margin.left}
          y1={margin.top + plotH}
          x2={margin.left + plotW}
          y2={margin.top + plotH}
          stroke={theme.axisStroke}
          strokeWidth={1.3}
        />

        {/* Lines + Markers */}
        {visual.series.map((s, sIdx) => {
          const color = s.color || DEFAULT_PALETTE[sIdx % DEFAULT_PALETTE.length];
          const pointsStr = s.values.map((v, i) => `${getX(i)},${getY(v)}`).join(' ');
          return (
            <g key={s.name}>
              <polyline
                fill="none"
                stroke={color}
                strokeWidth={2.75}
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeDasharray={s.dashed ? '6 4' : undefined}
                points={pointsStr}
              />
              {s.values.map((v, i) => {
                const cx = getX(i);
                const cy = getY(v);
                const isActive = activeIdx === i;
                return (
                  <g key={i}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 6 : 4.2}
                      fill={color}
                      stroke={theme.svgBg}
                      strokeWidth={1.75}
                    >
                      <title>{`${visual.xLabels[i]} — ${s.name}: ${formatDataValue(v, visual.unit)}`}</title>
                    </circle>
                    {(isActive || (visual.series.length <= 2 && (i === 0 || i === s.values.length - 1))) && (
                      <text
                        x={cx}
                        y={cy - 9}
                        textAnchor="middle"
                        fontSize={10}
                        fontWeight={700}
                        fill={color}
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        {formatAxisTick(v)}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Invisible Hover/Tap Targets per X Column */}
        {visual.xLabels.map((lbl, idx) => {
          const colCenter = getX(idx);
          const colW = plotW / Math.max(1, visual.xLabels.length);
          return (
            <rect
              key={`hit-${lbl}`}
              x={Math.max(margin.left, colCenter - colW / 2)}
              y={margin.top}
              width={colW}
              height={plotH + 28}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(hoveredIdx === idx ? null : idx)}
            />
          );
        })}
      </svg>

      {/* Interactive / Quick Data Summary Strip */}
      {activeIdx !== null ? (
        <div
          className={`px-3 py-2 rounded-lg border text-xs flex flex-wrap items-center justify-between gap-2 ${theme.subBg}`}
        >
          <span className="font-bold">{visual.xLabels[activeIdx]} Values:</span>
          <div className="flex flex-wrap items-center gap-3">
            {visual.series.map((s, sIdx) => (
              <span key={s.name} className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: s.color || DEFAULT_PALETTE[sIdx % DEFAULT_PALETTE.length] }}
                />
                <span>{s.name}:</span>
                <strong>{formatDataValue(s.values[activeIdx], visual.unit)}</strong>
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className={`text-[11px] text-center ${theme.mutedText}`}>
          Hover or tap any year/point on the graph to inspect exact figures.
        </div>
      )}
    </div>
  );
};

// ============================================================
// 3. PIE CHART RENDERER (1, 2, or 4 Pie Charts + Shared Legend)
// ============================================================
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildPieSlicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return ['M', cx, cy, 'L', start.x, start.y, 'A', r, r, 0, largeArc, 0, end.x, end.y, 'Z'].join(' ');
}

const PieChartRenderer: React.FC<{
  visual: WritingPieChartVisual;
  contrastTheme: ExamContrastTheme;
}> = ({ visual, contrastTheme }) => {
  const theme = getThemeColors(contrastTheme);
  const count = visual.charts.length;
  const gridCols =
    count === 1
      ? 'grid-cols-1 max-w-sm mx-auto'
      : count >= 4
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2';

  const legendItems = visual.charts[0]?.slices || [];

  return (
    <div className="space-y-4">
      <div className={`grid ${gridCols} gap-4`}>
        {visual.charts.map((chart) => {
          const total = chart.slices.reduce((sum, sl) => sum + sl.value, 0) || 100;
          let currentAngle = 0;

          return (
            <div
              key={chart.label}
              className={`rounded-xl border p-3.5 flex flex-col items-center ${theme.subBg}`}
            >
              <div className="text-xs font-bold text-center">{chart.label}</div>
              {chart.totalNote && (
                <div className={`text-[10px] mb-1 ${theme.mutedText}`}>{chart.totalNote}</div>
              )}

              <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-48 sm:h-48 my-1">
                {chart.slices.map((slice, sIdx) => {
                  const angleSpan = (slice.value / total) * 360;
                  const startAngle = currentAngle;
                  const endAngle = currentAngle + angleSpan;
                  const midAngle = startAngle + angleSpan / 2;
                  currentAngle = endAngle;
                  const color = slice.color || DEFAULT_PALETTE[sIdx % DEFAULT_PALETTE.length];
                  const labelPos = polarToCartesian(110, 110, 62, midAngle);

                  return (
                    <g key={slice.label}>
                      {angleSpan >= 359.9 ? (
                        <circle cx={110} cy={110} r={92} fill={color} stroke="#ffffff" strokeWidth={1.5}>
                          <title>{`${chart.label} — ${slice.label}: ${slice.value}%`}</title>
                        </circle>
                      ) : (
                        <path
                          d={buildPieSlicePath(110, 110, 92, startAngle, endAngle)}
                          fill={color}
                          stroke="#ffffff"
                          strokeWidth={1.5}
                        >
                          <title>{`${chart.label} — ${slice.label}: ${slice.value}%`}</title>
                        </path>
                      )}
                      {slice.value >= 6 && (
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 4}
                          textAnchor="middle"
                          fontSize={11.5}
                          fontWeight={800}
                          fill="#ffffff"
                          style={{ fontVariantNumeric: 'tabular-nums' }}
                        >
                          {slice.value}%
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Inline Compact Share Breakdown per Pie */}
              <div className="w-full space-y-1 pt-1 border-t border-slate-200/60 text-[11px]">
                {chart.slices.map((slice, sIdx) => (
                  <div key={slice.label} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: slice.color || DEFAULT_PALETTE[sIdx % DEFAULT_PALETTE.length] }}
                      />
                      <span className="truncate">{slice.label}</span>
                    </span>
                    <span className="font-mono font-bold tabular-nums shrink-0">{slice.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Shared Legend Key */}
      {legendItems.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] pt-1">
          {legendItems.map((sl, idx) => (
            <span key={sl.label} className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="w-2.5 h-2.5 rounded-xs shrink-0"
                style={{ backgroundColor: sl.color || DEFAULT_PALETTE[idx % DEFAULT_PALETTE.length] }}
              />
              <span>{sl.label}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================
// 4. TABLE RENDERER
// ============================================================
const TableRenderer: React.FC<{
  visual: WritingTableVisual;
  contrastTheme: ExamContrastTheme;
}> = ({ visual, contrastTheme }) => {
  const theme = getThemeColors(contrastTheme);

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-300/80">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className={`border-b ${theme.tableHeader}`}>
            {visual.headers.map((hdr, idx) => (
              <th
                key={hdr}
                className={`px-3 py-2.5 font-bold whitespace-nowrap ${
                  idx > 0 ? 'text-right' : 'text-left'
                }`}
              >
                {hdr}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visual.rows.map((row, rIdx) => (
            <tr
              key={row.label}
              className={`border-b last:border-b-0 ${theme.tableCellBorder} ${
                rIdx % 2 === 0 ? theme.tableRowEven : theme.tableRowOdd
              }`}
            >
              <td className="px-3 py-2.5 font-semibold">{row.label}</td>
              {row.cells.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="px-3 py-2.5 text-right font-mono tabular-nums font-medium whitespace-nowrap"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ============================================================
// 5. PROCESS DIAGRAM RENDERER (Linear & Cyclic + Side Loop)
// ============================================================
const ProcessDiagramRenderer: React.FC<{
  visual: WritingProcessDiagramVisual;
  contrastTheme: ExamContrastTheme;
}> = ({ visual, contrastTheme }) => {
  const theme = getThemeColors(contrastTheme);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {visual.stages.map((stage, idx) => {
          const isLast = idx === visual.stages.length - 1;
          return (
            <div key={stage.stepNumber} className="relative flex items-stretch gap-1.5">
              <div className={`flex-1 rounded-xl border p-3.5 flex flex-col justify-between space-y-2 ${theme.subBg}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {stage.stepNumber}
                    </span>
                    <h4 className="text-xs font-bold leading-snug">{stage.title}</h4>
                  </div>
                </div>
                <p className={`text-[11px] leading-relaxed ${theme.mutedText}`}>{stage.detail}</p>
                {stage.tag && (
                  <div className="pt-1 border-t border-slate-200/70 text-[10px] font-mono font-bold text-sky-700 uppercase tracking-wider">
                    {stage.tag}
                  </div>
                )}
              </div>

              {!isLast && (
                <div className="hidden lg:flex items-center justify-center text-slate-400 shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Side Loop / Secondary Return Pathway */}
      {visual.sideLoop && (
        <div className={`rounded-xl border-2 border-dashed p-3.5 flex items-start gap-3 ${
          contrastTheme === 'standard'
            ? 'bg-sky-50/70 border-sky-300 text-sky-950'
            : theme.subBg
        }`}>
          <RefreshCw className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-xs font-bold flex flex-wrap items-center gap-2">
              <span>{visual.sideLoop.title}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-100 text-sky-900">
                From Stage {visual.sideLoop.connectsFromStep}
                {visual.sideLoop.connectsToStep ? ` → Stage ${visual.sideLoop.connectsToStep}` : ' → Discharge / Output'}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed opacity-90">{visual.sideLoop.detail}</p>
          </div>
        </div>
      )}

      {visual.mode === 'cyclic' && !visual.sideLoop && (
        <div className={`rounded-xl border border-dashed p-2.5 flex items-center justify-center gap-2 text-xs font-semibold ${theme.subBg}`}>
          <RefreshCw className="w-4 h-4 text-emerald-600" />
          <span>Closed-loop recovery returns post-consumer material back to Stage 1</span>
        </div>
      )}
    </div>
  );
};

// ============================================================
// 6. FLOW CHART RENDERER (Decision Branches + Convergence)
// ============================================================
const FlowChartRenderer: React.FC<{
  visual: WritingFlowChartVisual;
  contrastTheme: ExamContrastTheme;
}> = ({ visual, contrastTheme }) => {
  const theme = getThemeColors(contrastTheme);

  return (
    <div className="space-y-2.5">
      {/* Entry Node */}
      <div className={`max-w-lg mx-auto rounded-xl border-2 p-3 text-center ${
        contrastTheme === 'standard' ? 'bg-slate-900 text-white border-slate-900' : theme.subBg
      }`}>
        <div className="text-xs font-bold">{visual.entryNode.title}</div>
        <div className="text-[11px] opacity-85 mt-0.5">{visual.entryNode.detail}</div>
      </div>

      <div className="flex justify-center">
        <ArrowDown className="w-4 h-4 text-slate-400" />
      </div>

      {/* Decision Router Node */}
      <div className={`max-w-lg mx-auto rounded-xl border-2 border-dashed p-3 text-center ${
        contrastTheme === 'standard' ? 'bg-amber-50 border-amber-400 text-amber-950' : theme.subBg
      }`}>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold">
          <GitBranch className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{visual.decisionNode.title}</span>
        </div>
        <div className="text-[11px] opacity-85 mt-0.5">{visual.decisionNode.criteria}</div>
      </div>

      <div className="flex justify-center">
        <ArrowDown className="w-4 h-4 text-slate-400" />
      </div>

      {/* Divergent Parallel Branches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {visual.branches.map((branch, bIdx) => (
          <div
            key={branch.label}
            className={`rounded-xl border p-3.5 space-y-2.5 flex flex-col justify-between ${theme.subBg}`}
          >
            <div className="space-y-2">
              <div className={`text-xs font-bold pb-1.5 border-b border-slate-200/80 ${
                bIdx === 0 ? 'text-sky-700' : 'text-emerald-700'
              }`}>
                {branch.label}
              </div>

              <div className="space-y-2">
                {branch.steps.map((st, sIdx) => (
                  <React.Fragment key={st.title}>
                    <div className="rounded-lg border border-slate-200 bg-white/95 text-slate-900 p-2.5">
                      <div className="text-[11px] font-bold">{st.title}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">{st.detail}</div>
                    </div>
                    {sIdx < branch.steps.length - 1 && (
                      <div className="flex justify-center">
                        <ArrowDown className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className={`rounded-lg px-2.5 py-2 text-[11px] font-bold text-center border ${
              bIdx === 0
                ? 'bg-sky-50 border-sky-200 text-sky-900'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              {branch.outcome}
            </div>
          </div>
        ))}
      </div>

      {/* Convergence Steps */}
      {visual.convergenceSteps && visual.convergenceSteps.length > 0 && (
        <>
          <div className="flex justify-center pt-1">
            <ArrowDown className="w-4 h-4 text-slate-400" />
          </div>
          <div className={`rounded-xl border p-3 space-y-2 ${theme.subBg}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-center opacity-75">
              Converged Downstream Finishing Pipeline
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {visual.convergenceSteps.map((cs, idx) => (
                <div key={cs.title} className="rounded-lg border border-slate-200 bg-white text-slate-900 p-2.5">
                  <div className="text-[11px] font-bold">
                    {idx + 1}. {cs.title}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">{cs.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Final Outcome Node */}
      {visual.finalOutcome && (
        <>
          <div className="flex justify-center">
            <ArrowDown className="w-4 h-4 text-slate-400" />
          </div>
          <div className={`max-w-lg mx-auto rounded-xl border-2 p-3 text-center ${
            contrastTheme === 'standard'
              ? 'bg-emerald-900 text-white border-emerald-900'
              : theme.subBg
          }`}>
            <div className="text-xs font-bold">{visual.finalOutcome.title}</div>
            <div className="text-[11px] opacity-90 mt-0.5">{visual.finalOutcome.detail}</div>
          </div>
        </>
      )}
    </div>
  );
};

// ============================================================
// 7. MAP COMPARISON RENDERER (2 or 3 Architectural Panels)
// ============================================================
const ZONE_ORDER: MapZonePosition[] = [
  'northwest',
  'north',
  'northeast',
  'west',
  'center',
  'east',
  'southwest',
  'south',
  'southeast',
];

function getFeatureStatusStyle(status: WritingMapFeature['status']) {
  switch (status) {
    case 'new':
      return {
        box: 'bg-emerald-50 border-emerald-500 text-emerald-950 border-solid',
        tag: 'bg-emerald-600 text-white',
        label: 'New',
      };
    case 'expanded':
      return {
        box: 'bg-amber-50 border-amber-500 text-amber-950 border-solid',
        tag: 'bg-amber-600 text-white',
        label: 'Expanded',
      };
    case 'removed':
      return {
        box: 'bg-rose-50/90 border-rose-400 text-rose-950 border-dashed',
        tag: 'bg-rose-600 text-white',
        label: 'Cleared / Replaced',
      };
    case 'natural':
      return {
        box: 'bg-teal-50 border-teal-500 text-teal-950 border-solid',
        tag: 'bg-teal-700 text-white',
        label: 'Natural Zone',
      };
    case 'existing':
    default:
      return {
        box: 'bg-slate-100 border-slate-400 text-slate-900 border-solid',
        tag: 'bg-slate-700 text-white',
        label: 'Retained',
      };
  }
}

const MapComparisonRenderer: React.FC<{
  visual: WritingMapVisual;
  contrastTheme: ExamContrastTheme;
  isZoomed?: boolean;
}> = ({ visual, contrastTheme, isZoomed }) => {
  const theme = getThemeColors(contrastTheme);
  const panelCount = visual.panels.length;
  const panelCols =
    panelCount >= 3
      ? isZoomed
        ? 'grid-cols-1 lg:grid-cols-3'
        : 'grid-cols-1'
      : isZoomed
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 xl:grid-cols-2';

  return (
    <div className="space-y-3">
      <div className={`grid ${panelCols} gap-3`}>
        {visual.panels.map((panel) => {
          const featuresByZone = new Map<MapZonePosition, WritingMapFeature[]>();
          for (const z of ZONE_ORDER) featuresByZone.set(z, []);
          for (const f of panel.features) {
            featuresByZone.get(f.zone)?.push(f);
          }

          return (
            <div
              key={panel.periodLabel}
              className={`rounded-xl border p-3 space-y-2.5 ${theme.subBg}`}
            >
              {/* Panel Header + Compass */}
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-300/70">
                <div>
                  <div className="text-xs font-bold">{panel.periodLabel}</div>
                  <div className={`text-[10px] ${theme.mutedText}`}>{visual.settingLabel}</div>
                </div>
                <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/80 border border-slate-300 text-slate-800 text-[10px] font-bold">
                  <Compass className="w-3.5 h-3.5 text-sky-700" />
                  <span>N ↑</span>
                </div>
              </div>

              {/* Water Edge Context Indicator */}
              {panel.waterEdge && panel.waterEdge !== 'none' && (
                <div className="px-2.5 py-1 rounded-md bg-sky-100 border border-sky-300 text-sky-950 text-[10px] font-semibold flex items-center justify-between">
                  <span>
                    {panel.waterEdge === 'north' && 'North Edge: Open Harbour & Seafront'}
                    {panel.waterEdge === 'perimeter' && 'Perimeter: Surrounding Shallow Coral Lagoon & Ocean'}
                    {panel.waterEdge === 'canal' && 'North Corridor: Millbrook Canal Waterway'}
                    {panel.waterEdge === 'river' && 'Adjacent River Channel'}
                  </span>
                  <span className="font-mono uppercase text-[9px] text-sky-700">Water</span>
                </div>
              )}

              {/* 3x3 Geographic Schematic Grid */}
              <div className="relative rounded-xl border border-slate-300 bg-white/95 p-2.5 text-slate-900">
                {/* Road axis guide decoration */}
                {panel.roadLayout && panel.roadLayout !== 'none' && (
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400 text-center pb-1.5">
                    Layout Axis: {panel.roadLayout}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {ZONE_ORDER.map((zone) => {
                    const items = featuresByZone.get(zone) || [];
                    if (items.length === 0) {
                      return (
                        <div
                          key={zone}
                          className="hidden sm:flex items-center justify-center rounded-lg border border-dashed border-slate-200/80 min-h-[54px] text-[9px] uppercase tracking-wider text-slate-300"
                        >
                          {zone}
                        </div>
                      );
                    }
                    return (
                      <div key={zone} className="space-y-1.5">
                        {items.map((feat) => {
                          const st = getFeatureStatusStyle(feat.status);
                          return (
                            <div
                              key={`${zone}-${feat.label}`}
                              className={`rounded-lg border p-2 ${st.box}`}
                            >
                              <div className="flex items-center justify-between gap-1 mb-0.5">
                                <span className="text-[9px] font-bold uppercase tracking-wider opacity-70">
                                  {zone}
                                </span>
                                <span className={`text-[8.5px] font-bold uppercase px-1.5 py-0.5 rounded ${st.tag}`}>
                                  {st.label}
                                </span>
                              </div>
                              <div className="text-[11px] font-bold leading-snug">{feat.label}</div>
                              {feat.note && (
                                <div className="text-[10px] opacity-80 mt-0.5">{feat.note}</div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Map Status Key */}
      <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] font-semibold">
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-xs bg-slate-700" /> Retained
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600" /> New
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-xs bg-amber-600" /> Expanded
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-xs bg-rose-600" /> Cleared / Replaced
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-xs bg-teal-700" /> Natural Zone
        </span>
      </div>
    </div>
  );
};

// ============================================================
// 8. MIXED CHARTS RENDERER (Coordinated Panels)
// ============================================================
const MixedChartsRenderer: React.FC<{
  visual: WritingMixedChartsVisual;
  contrastTheme: ExamContrastTheme;
  isZoomed?: boolean;
}> = ({ visual, contrastTheme, isZoomed }) => {
  const theme = getThemeColors(contrastTheme);

  return (
    <div className={`grid grid-cols-1 ${isZoomed ? 'xl:grid-cols-2' : ''} gap-4`}>
      {visual.panels.map((panel) => (
        <div key={panel.title} className={`rounded-xl border p-3.5 space-y-2 ${theme.subBg}`}>
          <div className="text-xs font-bold leading-snug">{panel.title}</div>
          {panel.kind === 'bar_chart' && (
            <BarChartRenderer visual={panel} contrastTheme={contrastTheme} isZoomed={isZoomed} />
          )}
          {panel.kind === 'line_graph' && (
            <LineGraphRenderer visual={panel} contrastTheme={contrastTheme} isZoomed={isZoomed} />
          )}
          {panel.kind === 'pie_chart' && (
            <PieChartRenderer visual={panel} contrastTheme={contrastTheme} />
          )}
          {panel.kind === 'table' && (
            <TableRenderer visual={panel} contrastTheme={contrastTheme} />
          )}
        </div>
      ))}
    </div>
  );
};

// ============================================================
// UNIFIED VISUAL SWITCHER + LIGHTBOX ZOOM WRAPPER
// ============================================================
const VisualBody: React.FC<{
  visual: WritingVisualData;
  contrastTheme: ExamContrastTheme;
  isZoomed?: boolean;
}> = ({ visual, contrastTheme, isZoomed }) => {
  switch (visual.kind) {
    case 'bar_chart':
      return <BarChartRenderer visual={visual} contrastTheme={contrastTheme} isZoomed={isZoomed} />;
    case 'line_graph':
      return <LineGraphRenderer visual={visual} contrastTheme={contrastTheme} isZoomed={isZoomed} />;
    case 'pie_chart':
      return <PieChartRenderer visual={visual} contrastTheme={contrastTheme} />;
    case 'table':
      return <TableRenderer visual={visual} contrastTheme={contrastTheme} />;
    case 'mixed_charts':
      return <MixedChartsRenderer visual={visual} contrastTheme={contrastTheme} isZoomed={isZoomed} />;
    case 'process_diagram':
      return <ProcessDiagramRenderer visual={visual} contrastTheme={contrastTheme} />;
    case 'flow_chart':
      return <FlowChartRenderer visual={visual} contrastTheme={contrastTheme} />;
    case 'map':
      return <MapComparisonRenderer visual={visual} contrastTheme={contrastTheme} isZoomed={isZoomed} />;
    default:
      return null;
  }
};

export const AcademicWritingVisual: React.FC<AcademicWritingVisualProps> = ({
  task,
  contrastTheme = 'standard',
}) => {
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  // Strict Academic-only safeguard
  if (task.courseType !== 'ielts_academic' || task.taskNumber !== 1) {
    return null;
  }

  const theme = getThemeColors(contrastTheme);
  const visual = task.visualData;

  if (!visual) {
    if (!task.chartDataSummary) return null;
    return (
      <div className={`rounded-2xl border p-4 text-xs space-y-1.5 ${theme.cardBg}`}>
        <div className="font-bold uppercase tracking-wider text-[10px]">
          Reference Data ({(task.chartType || 'chart').replace(/_/g, ' ')})
        </div>
        <p className="leading-relaxed whitespace-pre-line font-medium">{task.chartDataSummary}</p>
      </div>
    );
  }

  return (
    <>
      <div className={`rounded-2xl border p-4 sm:p-5 shadow-xs space-y-3 ${theme.cardBg}`}>
        {/* Visual Header + Zoom Button (top-right like official CD-IELTS) */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className={`text-sm sm:text-base font-bold leading-snug ${theme.titleText}`}>
              {visual.title}
            </h3>
            {visual.subtitle && (
              <p className={`text-[11px] leading-snug ${theme.mutedText}`}>{visual.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsZoomOpen(true)}
            title="Enlarge Chart / Diagram"
            aria-label="Enlarge Chart or Diagram"
            className={`p-2 rounded-lg border transition cursor-pointer shrink-0 ${theme.btnClass}`}
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Rendered Graphic */}
        <VisualBody visual={visual} contrastTheme={contrastTheme} />

        {/* Footnote / Source */}
        {visual.footnote && (
          <div className={`text-[11px] italic pt-1 border-t border-slate-200/70 ${theme.mutedText}`}>
            {visual.footnote}
          </div>
        )}
      </div>

      {/* Responsive Full-Screen Zoom Lightbox */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged view: ${visual.title}`}
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className={`w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border p-4 sm:p-6 shadow-2xl space-y-4 ${theme.cardBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">
                  Enlarged Task 1 Visual Reference
                </span>
                <h3 className={`text-base sm:text-lg font-bold leading-snug ${theme.titleText}`}>
                  {visual.title}
                </h3>
                {visual.subtitle && (
                  <p className={`text-xs ${theme.mutedText}`}>{visual.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Close enlarged chart view"
                className={`p-2 rounded-lg border transition cursor-pointer shrink-0 ${theme.btnClass}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <VisualBody visual={visual} contrastTheme={contrastTheme} isZoomed />

            {visual.footnote && (
              <div className={`text-xs italic pt-2 border-t border-slate-200/70 ${theme.mutedText}`}>
                {visual.footnote}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
