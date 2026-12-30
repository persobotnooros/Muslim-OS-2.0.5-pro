import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Compass,
  Navigation,
  CheckCircle2,
  RotateCcw,
  Volume2,
  Sparkles,
  Info,
  Smartphone,
  Sliders,
} from 'lucide-react';
import { QiblaInfo } from '../utils/qiblaUtils';

interface InteractiveQiblaCompassProps {
  qiblaInfo: QiblaInfo;
  cityName: string;
  isArabic: boolean;
  darkMode: boolean;
}

export default function InteractiveQiblaCompass({
  qiblaInfo,
  cityName,
  isArabic,
  darkMode,
}: InteractiveQiblaCompassProps) {
  // Compass state
  const [heading, setHeading] = useState<number>(0); // Device compass heading (0..360 deg)
  const [sensorActive, setSensorActive] = useState<boolean>(false);
  const [sensorSupported, setSensorSupported] = useState<boolean>(true);
  const [permissionState, setPermissionState] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [manualMode, setManualMode] = useState<boolean>(false);

  const prevAlignedRef = useRef(false);

  // Compute angle difference to Kaaba: 0 = facing Kaaba directly
  const relativeAngle = useMemo(() => {
    const diff = (qiblaInfo.bearingDegrees - heading + 360) % 360;
    return diff > 180 ? diff - 360 : diff; // -180 .. +180
  }, [qiblaInfo.bearingDegrees, heading]);

  const isAligned = useMemo(() => {
    return Math.abs(relativeAngle) <= 4;
  }, [relativeAngle]);

  // Haptic feedback when alignment is reached
  useEffect(() => {
    if (isAligned && !prevAlignedRef.current) {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate([60, 40, 60]);
        } catch {
          // Ignore vibration errors
        }
      }
    }
    prevAlignedRef.current = isAligned;
  }, [isAligned]);

  // Request orientation permissions (required for iOS 13+)
  const requestCompassPermission = async () => {
    const DeviceOrientation = window.DeviceOrientationEvent as any;
    if (typeof DeviceOrientation !== 'undefined' && typeof DeviceOrientation.requestPermission === 'function') {
      try {
        const response = await DeviceOrientation.requestPermission();
        if (response === 'granted') {
          setPermissionState('granted');
          enableOrientationListener();
        } else {
          setPermissionState('denied');
          setManualMode(true);
        }
      } catch {
        setManualMode(true);
      }
    } else {
      enableOrientationListener();
    }
  };

  const enableOrientationListener = () => {
    if (typeof window === 'undefined') return;

    let hasReceivedEvent = false;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      hasReceivedEvent = true;
      setSensorActive(true);
      setSensorSupported(true);

      let deviceHeading: number | null = null;

      // iOS compass heading
      if (typeof (e as any).webkitCompassHeading === 'number') {
        deviceHeading = (e as any).webkitCompassHeading;
      } else if (e.alpha !== null) {
        // Android standard (alpha = 0 when facing north)
        deviceHeading = (360 - e.alpha) % 360;
      }

      if (deviceHeading !== null && !manualMode) {
        setHeading(Math.round(deviceHeading));
      }
    };

    // Try absolute orientation first (Chrome Android standard for true compass)
    if ('ondeviceorientationabsolute' in (window as unknown as Record<string, unknown>)) {
      window.addEventListener('deviceorientationabsolute' as any, handleOrientation as any, true);
    } else {
      window.addEventListener('deviceorientation', handleOrientation, true);
    }

    // Check after 2 seconds if sensor fired; if not, suggest manual mode
    setTimeout(() => {
      if (!hasReceivedEvent) {
        setSensorSupported(false);
      }
    }, 2500);
  };

  useEffect(() => {
    enableOrientationListener();
    return () => {
      // Cleanup
    };
  }, [manualMode]);

  const cardSurface = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800 text-amber-50'
    : 'bg-white border border-emerald-100 text-emerald-950';

  return (
    <div className={`p-6 rounded-3xl shadow-md text-center max-w-lg mx-auto space-y-5 transition-all ${cardSurface}`}>
      {/* Header */}
      <div>
        <div className="flex items-center justify-center gap-2">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center border transition ${
            isAligned
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50'
              : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
          }`}>
            <Compass className={`w-4 h-4 ${sensorActive && !manualMode ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
          </div>
          <h3 className="text-xl font-bold">
            {isArabic ? 'محدد القبلة التفاعلي وبوصلة الهاتف' : 'Interactive Qibla Compass'}
          </h3>
        </div>
        <p className={`text-xs mt-1.5 ${darkMode ? 'text-emerald-200/75' : 'text-emerald-800/80'}`}>
          {isArabic
            ? `المسافة إلى مكة المكرمة: ~${qiblaInfo.distanceKm.toLocaleString('en-US')} كم (زاوية القبلة: ${qiblaInfo.bearingDegrees}° ${qiblaInfo.cardinalAr})`
            : `Distance to Makkah: ~${qiblaInfo.distanceKm.toLocaleString('en-US')} km (Qibla Bearing: ${qiblaInfo.bearingDegrees}° ${qiblaInfo.cardinalEn})`}
        </p>
      </div>

      {/* Sensor Controls / Live Compass Status */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {sensorActive && !manualMode ? (
          <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>{isArabic ? 'بوصلة الهاتف الحية نشطة' : 'Live Phone Compass Active'}</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={requestCompassPermission}
            className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1.5 shadow"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{isArabic ? 'تفعيل بوصلة الهاتف' : 'Enable Live Compass'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setManualMode(!manualMode)}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
            manualMode
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
              : darkMode
                ? 'bg-emerald-950/60 border-emerald-700 text-emerald-200'
                : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}
        >
          <Sliders className="w-3 h-3" />
          <span>{manualMode ? (isArabic ? 'التحكم اليدوي مفعل' : 'Manual Rotate') : (isArabic ? 'تدوير يدوي' : 'Manual')}</span>
        </button>
      </div>

      {/* Real-time Guidance Banner */}
      <div
        className={`p-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 border ${
          isAligned
            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300 ring-2 ring-emerald-400/50 shadow-lg animate-pulse'
            : Math.abs(relativeAngle) <= 15
              ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
              : 'bg-emerald-950/60 border-emerald-800 text-emerald-200/90'
        }`}
      >
        {isAligned ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {isArabic
                ? '✓ أنت الآن مواجه لقبلة المسلمين (الكعبة المشرفة) بدقة!'
                : '✓ Perfectly aligned with the Holy Kaaba!'}
            </span>
          </>
        ) : (
          <>
            <Navigation className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>
              {isArabic
                ? relativeAngle > 0
                  ? `انعطف يميناً بمقدار ${Math.round(relativeAngle)}° للوصول إلى القبلة`
                  : `انعطف يساراً بمقدار ${Math.round(Math.abs(relativeAngle))}° للوصول إلى القبلة`
                : relativeAngle > 0
                  ? `Turn right by ${Math.round(relativeAngle)}° to align with Qibla`
                  : `Turn left by ${Math.round(Math.abs(relativeAngle))}° to align with Qibla`}
            </span>
          </>
        )}
      </div>

      {/* COMPASS VISUAL DIAL */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto flex items-center justify-center select-none" dir="ltr">
        {/* Outer Ring: Rotates according to phone heading (-heading) */}
        <div
          className={`w-full h-full rounded-full border-4 relative flex items-center justify-center shadow-2xl transition-transform duration-300 ${
            isAligned
              ? 'border-emerald-400 bg-[#042017] ring-4 ring-emerald-500/30 shadow-emerald-500/20'
              : 'border-amber-500/60 bg-emerald-950 shadow-black/40'
          }`}
          style={{ transform: `rotate(${-heading}deg)` }}
        >
          {/* Compass Cardinals */}
          <span className="absolute top-2.5 text-xs font-extrabold text-amber-400">N / ش</span>
          <span className="absolute bottom-2.5 text-xs font-bold text-emerald-300/80">S / ج</span>
          <span className="absolute left-3 text-xs font-bold text-emerald-300/80">W / غ</span>
          <span className="absolute right-3 text-xs font-bold text-emerald-300/80">E / شق</span>

          {/* Dial Ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <div
              key={deg}
              className="absolute w-0.5 h-2 bg-amber-500/40"
              style={{
                top: 0,
                bottom: 0,
                left: 'calc(50% - 1px)',
                transform: `rotate(${deg}deg)`,
                transformOrigin: 'center center',
              }}
            />
          ))}

          {/* Center Kaaba Badge */}
          <div className="w-14 h-14 rounded-2xl bg-black/80 border-2 border-amber-400 flex flex-col items-center justify-center shadow-inner z-20">
            <span className="text-[10px] text-amber-400 font-bold">الكعبة</span>
            <span className="text-[8px] text-amber-200">KAABA</span>
          </div>

          {/* Qibla Needle: Fixed relative to North dial at qiblaInfo.bearingDegrees */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-300"
            style={{ transform: `rotate(${qiblaInfo.bearingDegrees}deg)` }}
          >
            {/* Kaaba Arrow (pointing outwards to rim) */}
            <div className="w-3 h-28 bg-gradient-to-t from-transparent via-amber-400 to-amber-300 rounded-full absolute bottom-1/2 origin-bottom shadow-lg flex items-start justify-center">
              <div className="w-5 h-5 -mt-2.5 bg-amber-400 rounded-full border-2 border-white shadow animate-pulse flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-emerald-950 rounded-full"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Device Forward Pointer (fixed to user's phone orientation) */}
        <div className="absolute top-0 w-3 h-4 bg-red-500 rounded-b-md shadow-md pointer-events-none z-30" />
      </div>

      {/* Manual Heading Slider */}
      {manualMode && (
        <div className="space-y-1.5 p-3 rounded-2xl bg-emerald-950/70 border border-emerald-800">
          <div className="flex justify-between text-xs font-semibold">
            <span>{isArabic ? 'محاكاة تدوير الهاتف:' : 'Simulate Phone Heading:'}</span>
            <span className="text-amber-400 font-mono">{heading}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={359}
            value={heading}
            onChange={(e) => setHeading(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      )}

      {/* HUD Metrics */}
      <div className="grid grid-cols-3 gap-2 text-xs pt-1 border-t border-emerald-500/20">
        <div className="p-2 rounded-xl bg-emerald-950/60 border border-emerald-800">
          <span className="opacity-75 block text-[10px]">{isArabic ? 'اتجاه هاتفك' : 'Device Heading'}</span>
          <span className="font-bold font-mono text-amber-300 text-sm">{heading}°</span>
        </div>
        <div className="p-2 rounded-xl bg-emerald-950/60 border border-emerald-800">
          <span className="opacity-75 block text-[10px]">{isArabic ? 'زاوية الكعبة' : 'Qibla Bearing'}</span>
          <span className="font-bold font-mono text-amber-300 text-sm">{qiblaInfo.bearingDegrees}°</span>
        </div>
        <div className="p-2 rounded-xl bg-emerald-950/60 border border-emerald-800">
          <span className="opacity-75 block text-[10px]">{isArabic ? 'فرق الزاوية' : 'Angle Delta'}</span>
          <span className={`font-bold font-mono text-sm ${isAligned ? 'text-emerald-400' : 'text-amber-400'}`}>
            {Math.abs(relativeAngle)}°
          </span>
        </div>
      </div>
    </div>
  );
}
