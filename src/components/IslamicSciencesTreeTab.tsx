// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, ExternalLink, GraduationCap, Network, RotateCcw, Users, ZoomIn, ZoomOut } from 'lucide-react';
import {
  ISLAMIC_SCIENCES_EDGES,
  ISLAMIC_SCIENCES_NODES,
  IslamicScienceNode,
} from '../data/islamicSciencesTreeData';
import { ISLAMIC_SCHOLARS } from '../data/islamicScholarsData';

interface IslamicSciencesTreeTabProps {
  isArabic: boolean;
  darkMode: boolean;
  focusScienceId?: string | null;
  onNavigateTab?: (tab: string, focusId?: string) => void;
}

export default function IslamicSciencesTreeTab({
  isArabic,
  darkMode,
  focusScienceId,
  onNavigateTab,
}: IslamicSciencesTreeTabProps) {
  const [selectedId, setSelectedId] = useState<string>('quran-sciences');
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<boolean>(false);
  const [dragOrigin, setDragOrigin] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  useEffect(() => {
    if (focusScienceId && ISLAMIC_SCIENCES_NODES.some((n) => n.id === focusScienceId)) {
      setSelectedId(focusScienceId);
      setCategoryFilter('all');
    }
  }, [focusScienceId]);

  const nodeMap = useMemo(() => new Map(ISLAMIC_SCIENCES_NODES.map((n) => [n.id, n])), []);
  const scholarMap = useMemo(() => new Map(ISLAMIC_SCHOLARS.map((s) => [s.id, s])), []);
  const selectedNode: IslamicScienceNode = nodeMap.get(selectedId) || ISLAMIC_SCIENCES_NODES[0];

  const connectedEdges = useMemo(
    () => ISLAMIC_SCIENCES_EDGES.filter((e) => e.from === selectedId || e.to === selectedId),
    [selectedId]
  );

  const colorHex: Record<IslamicScienceNode['categoryColor'], { fill: string; stroke: string }> = {
    emerald: { fill: '#065f46', stroke: '#34d399' },
    amber: { fill: '#92400e', stroke: '#fbbf24' },
    sky: { fill: '#075985', stroke: '#38bdf8' },
    rose: { fill: '#881337', stroke: '#fb7185' },
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/40 border-emerald-800/80 text-amber-50'
    : 'bg-white border-emerald-100 text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';

  return (
    <div className="space-y-6" data-testid="sciences-tree-tab">
      {/* Header + Controls */}
      <div className={`rounded-2xl border p-6 shadow-md ${cardBg}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                {isArabic ? 'شجرة العلوم الإسلامية التفاعلية' : 'Interactive Tree of Islamic Sciences'}
              </h2>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                {isArabic
                  ? 'خريطة معرفية تفاعلية قابلة للتكبير والتصغير والسحب لـ14 علماً شرعياً ولغوياً مع الروابط والتعريفات والمتون ومسارات التدرج.'
                  : 'Zoomable, pannable knowledge map across 14 disciplines, foundational texts, and tiered study roadmaps.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.2).toFixed(2))))}
              className="px-3 py-1.5 rounded-xl border border-emerald-600/40 bg-emerald-800/40 hover:bg-emerald-700/60 text-xs font-bold flex items-center gap-1 whitespace-nowrap"
            >
              <ZoomIn className="w-4 h-4 text-amber-400" />
              <span>{isArabic ? 'تكبير' : 'Zoom In'}</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.2).toFixed(2))))}
              className="px-3 py-1.5 rounded-xl border border-emerald-600/40 bg-emerald-800/40 hover:bg-emerald-700/60 text-xs font-bold flex items-center gap-1 whitespace-nowrap"
            >
              <ZoomOut className="w-4 h-4 text-amber-400" />
              <span>{isArabic ? 'تصغير' : 'Zoom Out'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              className="px-3 py-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500/25 text-xs font-bold flex items-center gap-1 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 text-amber-400" />
              <span>{isArabic ? 'إعادة الضبط' : 'Reset'}</span>
            </button>
          </div>
        </div>

        {/* Category quick filter */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: isArabic ? 'كل العلوم (14)' : 'All (14)' },
            { id: 'علوم الوحي والنقل', label: isArabic ? 'علوم الوحي والنقل' : 'Revelation Sciences' },
            { id: 'علوم الفقه والدراية', label: isArabic ? 'الفقه والأصول والمقاصد والفرائض' : 'Fiqh, Usul & Fara’id' },
            { id: 'علوم اللغة والآلة', label: isArabic ? 'اللغة العربية' : 'Arabic Language' },
            { id: 'التاريخ والسلوك', label: isArabic ? 'السيرة والتاريخ والتزكية' : 'History & Tazkiyah' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
                categoryFilter === cat.id
                  ? 'bg-amber-500 text-emerald-950 border-amber-400'
                  : darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100 hover:border-amber-500/40'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Knowledge Map + Node Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Interactive SVG Canvas */}
        <div className={`lg:col-span-7 rounded-2xl border overflow-hidden shadow-sm ${cardBg}`}>
          <div className={`px-4 py-2.5 border-b text-xs flex items-center justify-between ${darkMode ? 'border-emerald-800 bg-emerald-950/70' : 'border-emerald-100 bg-emerald-50/70'}`}>
            <span>
              {isArabic
                ? 'اسحب للتحريك أو انقر على أي علم لاستعراض فروعه ومتونه'
                : 'Drag to pan or click any discipline node to inspect details'}
            </span>
            <span className="font-bold text-amber-500" dir="ltr">{Math.round(zoom * 100)}%</span>
          </div>

          <div
            className={`relative h-[470px] sm:h-[520px] select-none overflow-hidden cursor-grab active:cursor-grabbing ${
              darkMode ? 'bg-[#031d16]' : 'bg-[#f4f7f2]'
            }`}
            onMouseDown={(e) => {
              setDragging(true);
              setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
            }}
            onMouseMove={(e) => {
              if (!dragging) return;
              setPan({ x: e.clientX - dragOrigin.x, y: e.clientY - dragOrigin.y });
            }}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
          >
            <svg
              viewBox="0 0 1000 700"
              className="w-full h-full"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
                transition: dragging ? 'none' : 'transform 160ms ease-out',
              }}
            >
              {/* Subtle grid lines */}
              <defs>
                <marker id="science-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" opacity="0.7" />
                </marker>
              </defs>

              {/* Edges */}
              {ISLAMIC_SCIENCES_EDGES.map((edge, idx) => {
                const from = nodeMap.get(edge.from);
                const to = nodeMap.get(edge.to);
                if (!from || !to) return null;
                const isHighlighted = edge.from === selectedId || edge.to === selectedId;
                return (
                  <line
                    key={idx}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={isHighlighted ? '#fbbf24' : darkMode ? '#1e5f4b' : '#94b8a6'}
                    strokeWidth={isHighlighted ? 3 : 1.5}
                    strokeDasharray={isHighlighted ? undefined : '5 4'}
                    opacity={isHighlighted ? 0.95 : 0.65}
                    markerEnd="url(#science-arrow)"
                  />
                );
              })}

              {/* Discipline Nodes */}
              {ISLAMIC_SCIENCES_NODES.map((node) => {
                const isSelected = node.id === selectedId;
                const dimmed = categoryFilter !== 'all' && node.categoryAr !== categoryFilter;
                const palette = colorHex[node.categoryColor];
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(node.id);
                    }}
                    className="cursor-pointer"
                    opacity={dimmed ? 0.28 : 1}
                    data-testid={`science-node-${node.id}`}
                  >
                    <rect
                      x={-88}
                      y={-28}
                      width={176}
                      height={56}
                      rx={14}
                      fill={isSelected ? '#f59e0b' : palette.fill}
                      stroke={isSelected ? '#fef3c7' : palette.stroke}
                      strokeWidth={isSelected ? 3 : 1.8}
                    />
                    <text
                      x={0}
                      y={-3}
                      textAnchor="middle"
                      fill={isSelected ? '#022c22' : '#fef3c7'}
                      fontSize="12.5"
                      fontWeight="700"
                    >
                      {isArabic ? node.nameAr : node.nameEn}
                    </text>
                    <text
                      x={0}
                      y={16}
                      textAnchor="middle"
                      fill={isSelected ? '#064e3b' : '#a7f3d0'}
                      fontSize="10"
                      fontWeight="500"
                    >
                      {isArabic ? `${node.branchesAr.length} فروع • 3 مستويات` : `${node.branchesAr.length} branches`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile/Keyboard Quick Node Selector Pills */}
          <div className={`p-3 border-t flex flex-wrap gap-1.5 ${darkMode ? 'border-emerald-800 bg-emerald-950/50' : 'border-emerald-100 bg-emerald-50/40'}`}>
            {ISLAMIC_SCIENCES_NODES.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setSelectedId(n.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                  n.id === selectedId
                    ? 'bg-amber-500 text-emerald-950 border-amber-400'
                    : darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-emerald-200 hover:border-amber-400/50'
                    : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                }`}
              >
                {isArabic ? n.nameAr : n.nameEn}
              </button>
            ))}
          </div>
        </div>

        {/* Science Details Drawer */}
        <div className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 shadow-sm space-y-4 ${cardBg}`}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-amber-500">{selectedNode.categoryAr}</span>
              <h3 className="text-xl font-bold mt-0.5">
                {isArabic ? selectedNode.nameAr : selectedNode.nameEn}
              </h3>
            </div>
            {selectedNode.appTabId && (
              <button
                type="button"
                onClick={() => onNavigateTab?.(selectedNode.appTabId!)}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold flex items-center gap-1.5 shrink-0 whitespace-nowrap"
              >
                <span>{isArabic ? 'افتح القسم' : 'Open Section'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Definitions */}
          <div className={`p-3.5 rounded-xl border space-y-1.5 text-xs sm:text-sm ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-50/70 border-emerald-200'}`}>
            <div><strong className="text-amber-500">{isArabic ? 'التعريف اللغوي: ' : 'Linguistic: '}</strong>{selectedNode.definitionLinguisticAr}</div>
            <div><strong className="text-amber-500">{isArabic ? 'التعريف الاصطلاحي: ' : 'Technical: '}</strong>{selectedNode.definitionTechnicalAr}</div>
            <div><strong className="text-amber-500">{isArabic ? 'النشأة والتأسيس: ' : 'Origins: '}</strong>{selectedNode.founderAndMilestoneAr}</div>
          </div>

          {/* Branches */}
          <div>
            <div className="text-xs font-bold text-amber-500 mb-1.5">
              {isArabic ? 'الفروع والمباحث الكبرى:' : 'Major Branches:'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedNode.branchesAr.map((b, i) => (
                <span key={i} className={`px-2.5 py-1 rounded-lg text-xs border ${darkMode ? 'bg-emerald-950/70 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-200'}`}>
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Mutun & Commentaries */}
          <div>
            <div className="text-xs font-bold text-amber-500 mb-1.5 flex items-center gap-1.5">
              <BookMarked className="w-3.5 h-3.5" />
              <span>{isArabic ? 'المتون وشروحها وأمهات المراجع:' : 'Classic Mutun & References:'}</span>
            </div>
            <div className="space-y-1.5">
              {selectedNode.mutunAndShuruhAr.map((m, i) => (
                <div key={i} className={`p-2.5 rounded-xl border text-xs ${darkMode ? 'bg-emerald-950/50 border-emerald-800' : 'bg-emerald-50/40 border-emerald-100'}`}>
                  <div className="font-bold">{m.matn} <span className={`font-normal ${mutedText}`}>({m.author})</span></div>
                  <div className={mutedText}>{isArabic ? `الشروح: ${m.sharh}` : `Commentaries: ${m.sharh}`}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Stage Study Roadmap */}
          <div>
            <div className="text-xs font-bold text-amber-500 mb-1.5 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{isArabic ? 'مسار التدرج في دراسة العلم:' : '3-Stage Study Roadmap:'}</span>
            </div>
            <div className="space-y-2">
              {selectedNode.studyRoadmap.map((st, idx) => (
                <div key={idx} className={`p-2.5 rounded-xl border text-xs ${darkMode ? 'bg-emerald-950/50 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-100'}`}>
                  <span className="font-bold text-amber-500">{isArabic ? st.levelAr : st.levelEn}: </span>
                  <span>{st.goalAr}</span>
                  <div className={`mt-1 ${mutedText}`}>{st.booksAr.join(' • ')}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Inter-science relationships */}
          {connectedEdges.length > 0 && (
            <div>
              <div className="text-xs font-bold text-amber-500 mb-1">
                {isArabic ? 'العلاقات التكاملية مع العلوم الأخرى:' : 'Connections with Other Sciences:'}
              </div>
              <ul className="space-y-1 text-xs">
                {connectedEdges.map((edge, idx) => {
                  const otherId = edge.from === selectedId ? edge.to : edge.from;
                  const other = nodeMap.get(otherId);
                  if (!other) return null;
                  return (
                    <li key={idx} className="flex items-start gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedId(otherId)}
                        className="font-bold text-amber-400 underline shrink-0"
                      >
                        {other.nameAr}
                      </button>
                      <span className={mutedText}>— {edge.relationAr}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Scholars */}
          <div className="pt-2 border-t border-emerald-500/15">
            <div className="text-xs font-bold mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              <span>{isArabic ? 'أبرز أعلام هذا العلم:' : 'Leading Scholars:'}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedNode.scholarIds.map((sid) => {
                const sc = scholarMap.get(sid);
                if (!sc) return null;
                return (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => onNavigateTab?.('scholars', sid)}
                    className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition ${
                      darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    {isArabic ? sc.nameAr : sc.nameEn}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
