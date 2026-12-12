import { useEffect, useState } from 'react';
import { Film, Pause, Play, RotateCcw } from 'lucide-react';
import type { TopicMediaItem } from '../data/topicMedia';

interface TopicVideoPlayerProps {
  topic: TopicMediaItem;
}

export function TopicVideoPlayer({ topic }: TopicVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const [elapsed, setElapsed] = useState(0);

  const totalSec = topic.durationSeconds;
  const chapterLen = totalSec / topic.chapters.length;
  const chapterIndex = Math.min(
    topic.chapters.length - 1,
    Math.floor(elapsed / chapterLen),
  );
  const activeChapter = topic.chapters[chapterIndex];
  const progressPct = Math.min(100, (elapsed / totalSec) * 100);
  const chapterProgress = Math.min(
    1,
    Math.max(0, (elapsed - chapterIndex * chapterLen) / chapterLen),
  );

  useEffect(() => {
    setElapsed(0);
    setIsPlaying(false);
    setHasStarted(false);
  }, [topic.categorySlug]);

  useEffect(() => {
    if (!isPlaying) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = ((now - last) / 1000) * speed;
      last = now;
      setElapsed((prev) => {
        const next = prev + dt;
        if (next >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, totalSec]);

  const formatSec = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const panDirection = chapterIndex % 2 === 0 ? 1 : -1;
  const kenBurnsScale = hasStarted ? 1.03 + chapterProgress * 0.06 : 1;
  const kenBurnsX = hasStarted ? panDirection * (chapterProgress - 0.5) * 2.2 : 0;

  return (
    <div className="bg-white dark:bg-[#121A2B] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
      <div className="relative aspect-[16/9] bg-[#0A0F1C] overflow-hidden select-none">
        <img
          src={topic.imageUrl}
          alt={topic.imageAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-300 ease-linear"
          style={{
            transform: `scale(${kenBurnsScale.toFixed(4)}) translate3d(${kenBurnsX.toFixed(2)}%, 0, 0)`,
          }}
        />

        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            hasStarted
              ? 'bg-gradient-to-t from-[#0A0F1C]/95 via-[#0A0F1C]/40 to-[#0A0F1C]/55'
              : 'bg-gradient-to-t from-[#0A0F1C]/92 via-[#0A0F1C]/45 to-[#0A0F1C]/25'
          }`}
        />

        <div className="absolute top-0 inset-x-0 px-5 pt-4 flex items-center justify-between text-xs text-white/90">
          <span className="inline-flex items-center gap-2 font-medium tracking-wide">
            <Film className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>CLICK EARN BRIEFING · {topic.topicName.toUpperCase()}</span>
          </span>
          <span className="font-mono text-white/80 tabular-nums">
            {hasStarted
              ? `CH ${String(chapterIndex + 1).padStart(2, '0')}/${String(topic.chapters.length).padStart(2, '0')} · ${formatSec(elapsed)}`
              : topic.durationLabel}
          </span>
        </div>

        {!hasStarted && (
          <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-xs text-white/75 mb-1">
                Editorial Visual Briefing · 4 Key Takeaways
              </p>
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white leading-snug">
                {topic.videoTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setHasStarted(true);
                setIsPlaying(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#10B981] hover:bg-[#0D9F6E] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Play Briefing</span>
            </button>
          </div>
        )}

        {hasStarted && (
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="bg-[#0A0F1C]/85 backdrop-blur-sm border-l-2 border-[#10B981] px-4 py-3 rounded-r-xl max-w-xl">
              <p className="text-xs font-semibold text-[#10B981] tracking-wide mb-0.5">
                {activeChapter.title}
              </p>
              <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                {activeChapter.caption}
              </p>
            </div>

            <div className="bg-[#0A0F1C]/85 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-2.5 shrink-0">
              <p className="text-[11px] uppercase tracking-wider text-slate-300">
                {activeChapter.metricLabel}
              </p>
              <p className="font-mono text-base font-semibold text-white tabular-nums mt-0.5">
                {activeChapter.metricValue}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-[#0B1F3A] text-white px-4 py-2.5 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => {
            setHasStarted(true);
            if (elapsed >= totalSec) setElapsed(0);
            setIsPlaying((p) => !p);
          }}
          aria-label={isPlaying ? 'Pause video briefing' : 'Play video briefing'}
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#10B981] text-white hover:bg-[#0D9F6E] cursor-pointer shrink-0"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        </button>

        <div className="flex-1 min-w-[140px]">
          <input
            type="range"
            min={0}
            max={totalSec}
            step={0.5}
            value={elapsed}
            aria-label="Seek briefing timeline"
            onChange={(e) => {
              setHasStarted(true);
              setElapsed(Number(e.target.value));
            }}
            className="w-full accent-[#10B981] cursor-pointer"
          />
        </div>

        <span className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
          {formatSec(elapsed)} / {topic.durationLabel}
        </span>

        <button
          type="button"
          onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
          className="px-2.5 py-1 text-xs font-mono border border-white/20 rounded-lg hover:bg-white/10 cursor-pointer"
        >
          {speed}x
        </button>

        <button
          type="button"
          onClick={() => {
            setHasStarted(true);
            setElapsed(0);
            setIsPlaying(true);
          }}
          aria-label="Restart briefing"
          className="p-1.5 text-slate-300 hover:text-white cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800">
        {topic.chapters.map((ch, idx) => {
          const isCurrent = hasStarted && idx === chapterIndex;
          return (
            <button
              key={ch.title}
              type="button"
              onClick={() => {
                setHasStarted(true);
                setElapsed(idx * chapterLen + 0.1);
                setIsPlaying(true);
              }}
              className={`p-3.5 text-left transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[#F7F9FC] dark:bg-[#0A0F1C]'
                  : 'bg-white dark:bg-[#121A2B] hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
            >
              <p className={`text-xs font-semibold mb-0.5 ${isCurrent ? 'text-[#10B981]' : 'text-[#0F172A] dark:text-slate-200'}`}>
                {ch.title}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">{ch.caption}</p>
            </button>
          );
        })}
      </div>

      <div className="h-0.5 bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full bg-[#10B981] transition-[width] duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
}
