import { useState } from 'react';
import {
  ArrowDownRight,
  Camera,
  Compass,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Sunset,
} from 'lucide-react';
import { CameraPreset, HeroVilla3D, LightingMood } from './HeroVilla3D';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  reducedMotion: boolean;
}

const MOOD_OPTIONS: { id: LightingMood; label: string; icon: typeof Moon }[] = [
  { id: 'day', label: 'Day', icon: Sun },
  { id: 'dusk', label: 'Dusk', icon: Sunset },
  { id: 'night', label: 'Night', icon: Moon },
];

const CAMERA_ANGLE_OPTIONS: { id: CameraPreset; label: string }[] = [
  { id: 'aerial', label: 'Aerial' },
  { id: 'poolside', label: 'Poolside' },
  { id: 'cantilever', label: 'Cantilever' },
  { id: 'courtyard', label: 'Courtyard' },
];

const HERO_STATS = [
  {
    display: '₹3,400+ Cr',
    target: '3400',
    prefix: '₹',
    suffix: '+ Cr',
    decimals: '0',
    label: 'Curated Portfolio',
  },
  {
    display: '18',
    target: '18',
    prefix: '',
    suffix: '',
    decimals: '0',
    label: 'Iconic Estates',
  },
  {
    display: '8',
    target: '8',
    prefix: '',
    suffix: '',
    decimals: '0',
    label: 'Indian Destinations',
  },
  {
    display: '98%',
    target: '98',
    prefix: '',
    suffix: '%',
    decimals: '0',
    label: 'Private Retention',
  },
];

export function HeroSection({ onNavigate, reducedMotion }: HeroSectionProps) {
  const [mood, setMood] = useState<LightingMood>('day');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('aerial');
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const isDay = mood === 'day';

  return (
    <section
      id="hero"
      className={`relative flex min-h-[580px] flex-col justify-between overflow-hidden pt-18 pb-5 transition-colors duration-500 sm:pt-20 lg:min-h-[660px] lg:pt-24 lg:pb-7 xl:min-h-[720px] ${
        isDay ? 'bg-[#f7f3eb]' : 'bg-[#161310]'
      }`}
    >
      {/* 3D Villa Canvas: dedicated unobstructed stage on mobile/tablet; full-bleed background on desktop (lg:) */}
      <div className="relative h-[280px] w-full shrink-0 sm:h-[340px] lg:absolute lg:inset-0 lg:z-0 lg:h-full">
        <HeroVilla3D
          mood={mood}
          cameraPreset={cameraPreset}
          autoRotate={autoRotate}
          resetSignal={resetSignal}
          reducedMotion={reducedMotion}
        />
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t to-transparent lg:hidden ${
            isDay ? 'from-[#f7f3eb]' : 'from-[#161310]'
          }`}
        />
        <div className="pointer-events-none absolute bottom-3 right-4 rounded-full border border-[#1c1713]/15 bg-[#fffdf9]/85 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#443b31] backdrop-blur-md lg:hidden">
          Drag 360° to Orbit
        </div>
      </div>

      {/* Desktop Contrast Scrims (adapts cleanly across Day / Dusk / Night) */}
      <div
        className={`pointer-events-none hidden bg-gradient-to-r to-transparent transition-opacity duration-500 lg:absolute lg:inset-0 lg:z-[1] lg:block ${
          isDay
            ? 'from-[#f7f3eb]/92 via-[#f7f3eb]/62'
            : 'from-[#161310]/86 via-[#161310]/42'
        }`}
      />
      <div
        className={`pointer-events-none hidden h-40 bg-gradient-to-t to-transparent transition-opacity duration-500 lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-[1] lg:block ${
          isDay
            ? 'from-[#f7f3eb] via-[#f7f3eb]/72'
            : 'from-[#161310] via-[#161310]/65'
        }`}
      />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-4 pt-3 pb-5 sm:px-6 lg:px-10 lg:py-6">
        <div className="pointer-events-none max-w-xl space-y-5">
          <div
            className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 backdrop-blur-md ${
              isDay
                ? 'border-[#b68425]/40 bg-[#fffdf9]/85 shadow-sm'
                : 'border-[#d4af37]/40 bg-[#1c1713]/75'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#b68425] shadow-[0_0_8px_#b68425]" />
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
                isDay ? 'text-[#8e6314]' : 'text-[#ebd38d]'
              }`}
            >
              Real-Time WebGL Architecture · 2026
            </span>
          </div>

          {/* TEXT EFFECT 1: Split Headline into display:block spans rising from y: 46 */}
          <h1
            className={`font-serif-display text-[2.4rem] font-medium leading-[1.06] tracking-tight sm:text-5xl lg:text-[4.25rem] ${
              isDay ? 'text-[#1c1713]' : 'text-[#fbf8f2]'
            }`}
          >
            <span className="block overflow-hidden pb-1 pr-2">
              <span data-hero-line className="block">
                Living Sculptures
              </span>
            </span>
            <span className="block overflow-hidden pb-1.5 pr-2">
              <span
                data-hero-line
                className={`block italic ${isDay ? 'text-[#9a6b16]' : 'text-[#ebd38d]'}`}
              >
                Above the Horizon.
              </span>
            </span>
          </h1>

          <p
            className={`max-w-md text-base leading-relaxed sm:text-[17px] ${
              isDay ? 'text-[#4f453a]' : 'text-[#e2dcd1]'
            }`}
          >
            India’s finest cliffside sanctuaries, sea-facing penthouses, and Himalayan
            estates crafted by visionary architects—experienced in real-time 3D.
          </p>

          {/* Dual Magnetic Sweep CTA Buttons (44px+ tap target) */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              data-magnetic
              onClick={() => onNavigate('properties')}
              className="btn-sweep btn-sweep-gold inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#b68425] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#fffdf9] shadow-[0_10px_28px_rgba(182,132,37,0.3)]"
            >
              <span>Explore Residences</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              data-magnetic
              onClick={() => onNavigate('highlights')}
              className={`btn-sweep inline-flex min-h-[46px] items-center gap-2.5 rounded-full border px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-md ${
                isDay
                  ? 'border-[#1c1713]/20 bg-[#fffdf9]/85 text-[#1c1713] shadow-sm'
                  : 'border-white/25 bg-[#1c1713]/75 text-[#fbf8f2]'
              }`}
            >
              <Compass className="h-4 w-4 text-current" />
              <span>3D Property Anatomy</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Camera Presets + Day/Dusk/Night Toggle + Animated Counters */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Camera Angle Presets */}
          <div className="glass-panel inline-flex w-full flex-wrap items-center justify-between gap-1 rounded-2xl p-1 sm:w-auto sm:justify-start sm:rounded-full">
            <span className="inline-flex items-center gap-1.5 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6d6153] sm:px-2.5">
              <Camera className="h-3.5 w-3.5 text-[#b68425]" />
              <span className="hidden sm:inline">View</span>
            </span>
            {CAMERA_ANGLE_OPTIONS.map((cam) => {
              const active = cameraPreset === cam.id;
              return (
                <button
                  key={cam.id}
                  type="button"
                  onClick={() => setCameraPreset(cam.id)}
                  className={`min-h-[38px] rounded-xl px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-all duration-300 sm:rounded-full sm:px-3 ${
                    active
                      ? 'border border-[#b68425]/45 bg-[#b68425]/15 text-[#8e6314]'
                      : 'text-[#574d42] hover:text-[#1c1713]'
                  }`}
                >
                  {cam.label}
                </button>
              );
            })}
          </div>

          {/* Day / Dusk / Night Toggle & Orbit Controls */}
          <div className="glass-panel inline-flex w-full flex-wrap items-center justify-between gap-1 rounded-2xl p-1 sm:w-auto sm:justify-start sm:rounded-full">
            {MOOD_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = mood === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMood(opt.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-wide transition-all duration-300 ${
                    active
                      ? 'bg-[#b68425] text-[#fffdf9] shadow-sm'
                      : 'text-[#574d42] hover:text-[#1c1713]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{opt.label}</span>
                </button>
              );
            })}

            <div className="mx-1 h-4 w-[1px] bg-[#1c1713]/15" />

            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              aria-label={autoRotate ? 'Pause 3D rotation' : 'Play 3D rotation'}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#9a6b16] transition-colors hover:bg-[#1c1713]/5"
            >
              {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{autoRotate ? 'Orbiting' : 'Paused'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCameraPreset('aerial');
                setResetSignal((s) => s + 1);
              }}
              aria-label="Reset 3D camera angle"
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-full text-[#574d42] transition-colors hover:bg-[#1c1713]/8 hover:text-[#1c1713]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Aligned Architectural Stats Strip (Final values in HTML + Animated Counters) */}
        <div className="glass-panel grid grid-cols-2 divide-y divide-[#1c1713]/10 rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-center px-5 py-3.5 sm:px-6 sm:py-4"
            >
              <span
                data-counter
                data-counter-target={stat.target}
                data-counter-prefix={stat.prefix}
                data-counter-suffix={stat.suffix}
                data-counter-decimals={stat.decimals}
                className="font-serif-display text-2xl font-semibold tracking-tight text-[#1c1713] tabular-nums sm:text-3xl"
              >
                {stat.display}
              </span>
              <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6d6153]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
