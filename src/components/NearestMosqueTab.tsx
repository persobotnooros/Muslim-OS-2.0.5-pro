import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Crosshair,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  RefreshCw,
  Star,
} from 'lucide-react';
import { TranslationSet } from '../i18n/translations';
import {
  LatLngPoint,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsSearchUrl,
  buildOpenStreetMapSearchUrl,
  calculateDistanceMeters,
  extractLatLng,
  formatDistance,
  isQuotaExceededError,
  isSafeHttpUrl,
} from '../utils/mosqueUtils';

interface MosquePlace {
  id: string;
  name: string;
  address: string;
  location: LatLngPoint;
  distanceMeters: number;
  googleMapsUri?: string;
  rating?: number;
}

interface NearestMosqueTabProps {
  cityName: string;
  cityCoords: LatLngPoint;
  mapsLang: string;
  darkMode: boolean;
  t: TranslationSet['mosques'];
}

const RADIUS_OPTIONS = [1000, 3000, 5000, 10000];
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

interface MosqueMapInnerProps {
  center: LatLngPoint;
  centerLabel: string;
  radiusMeters: number;
  mapsLang: string;
  refreshNonce: number;
  mosques: MosquePlace[];
  selectedId: string | null;
  onSelectMosque: (id: string | null) => void;
  onMosquesLoaded: (places: MosquePlace[]) => void;
  onLoadingChange: (loading: boolean) => void;
  onErrorChange: (errorMsg: string) => void;
  t: TranslationSet['mosques'];
}

function MosqueMapInner({
  center,
  centerLabel,
  radiusMeters,
  mapsLang,
  refreshNonce,
  mosques,
  selectedId,
  onSelectMosque,
  onMosquesLoaded,
  onLoadingChange,
  onErrorChange,
  t,
}: MosqueMapInnerProps) {
  const map = useMap();
  const coreLib = useMapsLibrary('core');
  const placesLib = useMapsLibrary('places');

  const centerLat = center.lat;
  const centerLng = center.lng;

  const callbacksRef = useRef({
    onMosquesLoaded,
    onLoadingChange,
    onErrorChange,
    errorLoadingText: t.errorLoading,
  });
  callbacksRef.current = {
    onMosquesLoaded,
    onLoadingChange,
    onErrorChange,
    errorLoadingText: t.errorLoading,
  };

  const inFlightRef = useRef<{ key: string; promise: Promise<MosquePlace[]> } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  const requestKey = `${centerLat.toFixed(5)},${centerLng.toFixed(5)}:${radiusMeters}:${mapsLang}:${refreshNonce}`;

  // Pan map smoothly when center changes
  useEffect(() => {
    if (!map) return;
    map.panTo({ lat: centerLat, lng: centerLng });
  }, [map, centerLat, centerLng]);

  // Fit bounds when a new list of mosques arrives
  useEffect(() => {
    if (!map || !coreLib || mosques.length === 0) return;
    const bounds = new coreLib.LatLngBounds();
    bounds.extend({ lat: centerLat, lng: centerLng });
    for (const m of mosques.slice(0, 6)) {
      bounds.extend(m.location);
    }
    map.fitBounds(bounds, 48);
  }, [map, coreLib, mosques, centerLat, centerLng]);

  // Pan to selected mosque when user clicks a card
  useEffect(() => {
    if (!map || !selectedId) return;
    const found = mosques.find((m) => m.id === selectedId);
    if (found) {
      map.panTo(found.location);
    }
  }, [map, selectedId, mosques]);

  // Nearby Mosque Search via Places API (New) Place.searchNearby
  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    const origin: LatLngPoint = { lat: centerLat, lng: centerLng };

    callbacksRef.current.onLoadingChange(true);
    callbacksRef.current.onErrorChange('');

    let promise: Promise<MosquePlace[]>;
    if (inFlightRef.current && inFlightRef.current.key === requestKey) {
      promise = inFlightRef.current.promise;
    } else {
      const request = {
        fields: [
          'id',
          'displayName',
          'location',
          'formattedAddress',
          'googleMapsURI',
          'rating',
        ],
        locationRestriction: {
          center: origin,
          radius: radiusMeters,
        },
        includedPrimaryTypes: ['mosque'],
        maxResultCount: 10,
        rankPreference: placesLib.SearchNearbyRankPreference.DISTANCE,
        language: mapsLang,
      };

      promise = placesLib.Place.searchNearby(request).then((response: any) => {
        const rawPlaces: any[] = response?.places ?? [];
        const normalized: MosquePlace[] = [];
        for (const p of rawPlaces) {
          const loc = extractLatLng(p?.location);
          if (!loc) continue;
          const id = String(p?.id || `${loc.lat.toFixed(5)},${loc.lng.toFixed(5)}`);
          const name = String(p?.displayName || '').trim();
          if (!name) continue;
          normalized.push({
            id,
            name,
            address: String(p?.formattedAddress || '').trim(),
            location: loc,
            distanceMeters: calculateDistanceMeters(origin, loc),
            googleMapsUri: typeof p?.googleMapsURI === 'string' ? p.googleMapsURI : undefined,
            rating: typeof p?.rating === 'number' ? p.rating : undefined,
          });
        }
        normalized.sort((a, b) => a.distanceMeters - b.distanceMeters);
        return normalized;
      });

      inFlightRef.current = { key: requestKey, promise };
    }

    promise
      .then((list) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        callbacksRef.current.onMosquesLoaded(list);
        callbacksRef.current.onLoadingChange(false);
      })
      .catch((err) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        callbacksRef.current.onLoadingChange(false);
        if (isQuotaExceededError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        callbacksRef.current.onErrorChange(callbacksRef.current.errorLoadingText);
      })
      .finally(() => {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, requestKey, centerLat, centerLng, radiusMeters, mapsLang]);

  const selectedMosque = useMemo(
    () => mosques.find((m) => m.id === selectedId) || null,
    [mosques, selectedId]
  );

  return (
    <div className="relative h-[380px] sm:h-[440px] w-full rounded-2xl overflow-hidden border border-emerald-700/40 shadow-inner bg-emerald-950/10">
      <GoogleMap
        defaultCenter={{ lat: centerLat, lng: centerLng }}
        defaultZoom={14}
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={ATTRIBUTION_IDS}
        gestureHandling="greedy"
        streetViewControl={false}
        mapTypeControl={false}
        className="w-full h-full"
      >
        {/* User / City Center Marker */}
        <AdvancedMarker position={{ lat: centerLat, lng: centerLng }} title={centerLabel}>
          <Pin background="#0ea5e9" borderColor="#ffffff" glyphColor="#ffffff" scale={1.05} />
        </AdvancedMarker>

        {/* Mosque Markers */}
        {mosques.map((mosque, idx) => {
          const isSelected = mosque.id === selectedId;
          return (
            <AdvancedMarker
              key={mosque.id}
              position={mosque.location}
              title={mosque.name}
              zIndex={isSelected ? 50 : 20 - idx}
              onClick={() => onSelectMosque(mosque.id)}
            >
              <Pin
                background={isSelected ? '#f59e0b' : '#065f46'}
                borderColor={isSelected ? '#022c22' : '#fbbf24'}
                glyphColor={isSelected ? '#022c22' : '#fef3c7'}
                scale={isSelected ? 1.2 : 1.0}
              />
            </AdvancedMarker>
          );
        })}

        {/* Safe React InfoWindow */}
        {selectedMosque && (
          <InfoWindow
            position={selectedMosque.location}
            onCloseClick={() => onSelectMosque(null)}
            pixelOffset={[0, -36]}
          >
            <div className="text-emerald-950 text-start min-w-[200px] max-w-[260px] p-1 space-y-1.5">
              <p className="font-bold text-sm leading-snug">{selectedMosque.name}</p>
              {selectedMosque.address && (
                <p className="text-xs text-emerald-900/80 leading-snug">
                  {selectedMosque.address}
                </p>
              )}
              <div className="flex items-center gap-3 text-xs font-semibold text-emerald-800">
                <span>
                  {formatDistance(
                    selectedMosque.distanceMeters,
                    t.distanceUnitKm,
                    t.distanceUnitM
                  )}
                </span>
                {typeof selectedMosque.rating === 'number' && (
                  <span className="inline-flex items-center gap-0.5 text-amber-700">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    {selectedMosque.rating.toFixed(1)}
                  </span>
                )}
              </div>
              <div className="pt-1 flex flex-wrap gap-2">
                <a
                  href={buildGoogleMapsDirectionsUrl(selectedMosque.location)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-900 text-amber-200 text-[11px] font-bold hover:bg-emerald-800 transition"
                >
                  <Navigation className="w-3 h-3" />
                  <span>{t.directions}</span>
                </a>
                {isSafeHttpUrl(selectedMosque.googleMapsUri) && (
                  <a
                    href={selectedMosque.googleMapsUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 text-emerald-950 text-[11px] font-semibold hover:bg-amber-200 transition"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{t.openInGoogleMaps}</span>
                  </a>
                )}
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function NearestMosqueTab({
  cityName,
  cityCoords,
  mapsLang,
  darkMode,
  t,
}: NearestMosqueTabProps) {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

  const [useGps, setUseGps] = useState<boolean>(false);
  const [gpsCoords, setGpsCoords] = useState<LatLngPoint | null>(null);
  const [locating, setLocating] = useState<boolean>(false);
  const [locationNotice, setLocationNotice] = useState<string>('');
  const [radiusMeters, setRadiusMeters] = useState<number>(3000);
  const [refreshNonce, setRefreshNonce] = useState<number>(0);

  const [mosques, setMosques] = useState<MosquePlace[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const activeCenter: LatLngPoint = useGps && gpsCoords ? gpsCoords : cityCoords;
  const activeCenterLabel = useGps && gpsCoords ? t.yourLocation : `${t.cityCenter}: ${cityName}`;

  const handleMosquesLoaded = useCallback((list: MosquePlace[]) => {
    setMosques(list);
    setSelectedId((prev) => (prev && list.some((m) => m.id === prev) ? prev : null));
  }, []);

  const handleRequestGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setUseGps(false);
      setLocationNotice(t.gpsUnavailable);
      return;
    }
    setLocating(true);
    setLocationNotice('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setUseGps(true);
        setLocating(false);
      },
      (err) => {
        setUseGps(false);
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocationNotice(t.gpsDenied);
        } else {
          setLocationNotice(t.gpsUnavailable);
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleUseCity = () => {
    setUseGps(false);
    setLocationNotice('');
  };

  const handleRetry = () => {
    setErrorMsg('');
    setRefreshNonce((n) => n + 1);
  };

  const cardSurface = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-200/80';
  const headingText = darkMode ? 'text-amber-100' : 'text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/75' : 'text-emerald-800/80';

  const externalGoogleUrl = buildGoogleMapsSearchUrl(activeCenter);
  const externalOsmUrl = buildOpenStreetMapSearchUrl(activeCenter);

  return (
    <div className="space-y-6">
      {/* Header & Controls Card */}
      <section className={`p-5 sm:p-6 rounded-2xl ${cardSurface} shadow-md space-y-4`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className={`text-xl sm:text-2xl font-bold flex items-center gap-2 ${headingText}`}>
              <MapPin className="w-6 h-6 text-amber-500 shrink-0" />
              <span>{t.title}</span>
            </h2>
            <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRequestGps}
              disabled={locating}
              className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs sm:text-sm hover:bg-amber-400 disabled:opacity-60 transition shadow flex items-center gap-1.5"
            >
              {locating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Crosshair className="w-4 h-4" />
              )}
              <span>{locating ? t.locating : t.useMyLocation}</span>
            </button>

            {useGps && (
              <button
                type="button"
                onClick={handleUseCity}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-200 hover:bg-emerald-800'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                {t.useCityLocation}
              </button>
            )}

            <button
              type="button"
              onClick={handleRetry}
              disabled={loading || !apiKey}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 disabled:opacity-50 ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-700 text-amber-200 hover:bg-emerald-800'
                  : 'bg-emerald-900 border-emerald-900 text-amber-200 hover:bg-emerald-800'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{t.refresh}</span>
            </button>
          </div>
        </div>

        {/* Status & Radius Bar */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border ${
            darkMode
              ? 'bg-emerald-950/60 border-emerald-800'
              : 'bg-emerald-50/70 border-emerald-200'
          }`}
        >
          <div className={`text-xs font-medium flex items-center gap-2 ${headingText}`}>
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                useGps ? 'bg-sky-500' : 'bg-amber-500'
              }`}
            />
            <span>{useGps ? t.usingGps : `${t.usingCityPrefix} ${cityName}`}</span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-semibold ${mutedText}`}>{t.radiusLabel}:</span>
            {RADIUS_OPTIONS.map((r) => {
              const active = radiusMeters === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadiusMeters(r)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                    active
                      ? 'bg-amber-500 text-emerald-950 border-amber-500'
                      : darkMode
                      ? 'bg-emerald-900/50 border-emerald-700 text-emerald-100 hover:border-amber-400'
                      : 'bg-white border-emerald-200 text-emerald-900 hover:border-amber-500'
                  }`}
                >
                  {r / 1000} {t.distanceUnitKm}
                </button>
              );
            })}
          </div>
        </div>

        {locationNotice && (
          <div
            className={`px-4 py-2.5 rounded-xl text-xs font-medium border flex items-center gap-2 ${
              darkMode
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{locationNotice}</span>
          </div>
        )}

        {/* Map + Results Split Layout */}
        {!apiKey ? (
          <div
            className={`p-6 rounded-2xl border border-dashed text-center space-y-3 ${
              darkMode
                ? 'bg-emerald-950/50 border-emerald-700 text-emerald-100'
                : 'bg-emerald-50/50 border-emerald-300 text-emerald-950'
            }`}
          >
            <MapPin className="w-8 h-8 mx-auto text-amber-500" />
            <h3 className="font-bold text-base">{t.noApiKeyTitle}</h3>
            <p className={`text-xs max-w-md mx-auto ${mutedText}`}>{t.noApiKeyBody}</p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <a
                href={externalGoogleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs hover:bg-amber-400 transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t.openInGoogleMaps}</span>
              </a>
              <a
                href={externalOsmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold transition ${
                  darkMode
                    ? 'border-emerald-700 text-amber-200 hover:bg-emerald-800'
                    : 'border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t.openAreaInOsm}</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Google Map Panel */}
            <div className="lg:col-span-7 space-y-3">
              <APIProvider apiKey={apiKey} language={mapsLang} libraries={['places', 'marker']}>
                <MosqueMapInner
                  center={activeCenter}
                  centerLabel={activeCenterLabel}
                  radiusMeters={radiusMeters}
                  mapsLang={mapsLang}
                  refreshNonce={refreshNonce}
                  mosques={mosques}
                  selectedId={selectedId}
                  onSelectMosque={setSelectedId}
                  onMosquesLoaded={handleMosquesLoaded}
                  onLoadingChange={setLoading}
                  onErrorChange={setErrorMsg}
                  t={t}
                />
              </APIProvider>

              {/* Alternative map external links (uses only user/city coordinates, not Google Places data) */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={externalGoogleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border font-semibold transition ${
                      darkMode
                        ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:bg-emerald-800'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t.openInGoogleMaps}</span>
                  </a>
                  <a
                    href={externalOsmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border font-semibold transition ${
                      darkMode
                        ? 'bg-emerald-950 border-emerald-700 text-emerald-200 hover:bg-emerald-800'
                        : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t.openAreaInOsm}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Results List Panel */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className={`text-sm font-bold flex items-center gap-2 ${headingText}`}>
                  <span>{t.resultsHeading}</span>
                  {!loading && !errorMsg && (
                    <span
                      className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                        darkMode
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-amber-100 text-amber-900 border border-amber-300'
                      }`}
                    >
                      {mosques.length}
                    </span>
                  )}
                </h3>
                {loading && (
                  <span className={`inline-flex items-center gap-1.5 text-xs ${mutedText}`}>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500" />
                    {t.searching}
                  </span>
                )}
              </div>

              {errorMsg && (
                <div
                  className={`p-4 rounded-xl border text-xs space-y-2 ${
                    darkMode
                      ? 'bg-red-500/15 border-red-500/40 text-red-200'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}
                >
                  <p className="font-medium flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="px-3 py-1 rounded-lg bg-amber-500 text-emerald-950 font-bold hover:bg-amber-400 transition"
                  >
                    {t.retry}
                  </button>
                </div>
              )}

              {!loading && !errorMsg && mosques.length === 0 && (
                <div
                  className={`p-6 rounded-xl border border-dashed text-center text-xs ${
                    darkMode
                      ? 'border-emerald-700 text-emerald-200/75'
                      : 'border-emerald-200 text-emerald-800/75'
                  }`}
                >
                  {t.noResults}
                </div>
              )}

              {mosques.length > 0 && (
                <ul className="space-y-2.5 max-h-[420px] overflow-y-auto pe-1">
                  {mosques.map((mosque, index) => {
                    const isSelected = mosque.id === selectedId;
                    return (
                      <li
                        key={mosque.id}
                        className={`p-3.5 rounded-xl border transition cursor-pointer space-y-2 ${
                          isSelected
                            ? darkMode
                              ? 'bg-emerald-950 border-amber-400 shadow-md'
                              : 'bg-amber-50 border-amber-500 shadow-md'
                            : darkMode
                            ? 'bg-emerald-950/50 border-emerald-800 hover:border-amber-500/50'
                            : 'bg-emerald-50/40 border-emerald-200 hover:border-amber-400'
                        }`}
                        onClick={() => setSelectedId(mosque.id)}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2 min-w-0">
                            <span
                              className={`inline-flex items-center justify-center w-5 h-5 rounded-md text-[11px] font-bold shrink-0 mt-0.5 ${
                                darkMode
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-amber-100 text-amber-900 border border-amber-300'
                              }`}
                            >
                              {index + 1}
                            </span>
                            <div className="min-w-0">
                              <p className={`text-sm font-bold leading-snug ${headingText}`}>
                                {mosque.name}
                              </p>
                              {mosque.address && (
                                <p className={`text-xs mt-0.5 leading-snug ${mutedText}`}>
                                  {mosque.address}
                                </p>
                              )}
                            </div>
                          </div>
                          <span
                            className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md shrink-0 ${
                              darkMode
                                ? 'bg-emerald-900 text-amber-300 border border-emerald-700'
                                : 'bg-emerald-900 text-amber-200'
                            }`}
                          >
                            {formatDistance(
                              mosque.distanceMeters,
                              t.distanceUnitKm,
                              t.distanceUnitM
                            )}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
                          <div className="flex items-center gap-2 text-xs">
                            {typeof mosque.rating === 'number' && (
                              <span
                                className={`inline-flex items-center gap-1 font-semibold ${
                                  darkMode ? 'text-amber-300' : 'text-amber-700'
                                }`}
                              >
                                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                                {mosque.rating.toFixed(1)}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                            <a
                              href={buildGoogleMapsDirectionsUrl(mosque.location)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 text-emerald-950 text-[11px] font-bold hover:bg-amber-400 transition"
                            >
                              <Navigation className="w-3 h-3" />
                              <span>{t.directions}</span>
                            </a>
                            {isSafeHttpUrl(mosque.googleMapsUri) && (
                              <a
                                href={mosque.googleMapsUri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
                                  darkMode
                                    ? 'border-emerald-700 text-amber-200 hover:bg-emerald-800'
                                    : 'border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                                }`}
                              >
                                <ExternalLink className="w-3 h-3" />
                                <span>{t.openInGoogleMaps}</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Privacy & Google Maps End User Terms Notice */}
        <p className={`text-[11px] pt-3 border-t border-emerald-500/15 ${mutedText}`}>
          {t.privacyNote}{' '}
          <a
            href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-amber-500"
          >
            {t.termsLinkLabel}
          </a>{' '}
          •{' '}
          <a
            href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-amber-500"
          >
            {t.privacyLinkLabel}
          </a>
        </p>
      </section>
    </div>
  );
}
