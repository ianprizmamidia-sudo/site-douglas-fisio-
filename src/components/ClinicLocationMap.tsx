/// <reference types="google.maps" />
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CONTACT } from '../data/content';

const CLINIC_QUERY =
  'Espaço Vincular Metropolitan, Av. Deputada Ceci Cunha, 1179, Novo Horizonte, Arapiraca, AL';
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  'Av. Deputada Ceci Cunha, 1179, Novo Horizonte, Arapiraca - AL'
)}`;

interface ResolvedPlace {
  position: { lat: number; lng: number };
  title: string;
  address: string;
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('QuotaExceeded')
  );
}

function ClinicMapCanvas({ apiKey }: { apiKey: string }) {
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [resolved, setResolved] = useState<ResolvedPlace | null>(null);
  const [placeFailed, setPlaceFailed] = useState(false);
  const [infoOpen, setInfoOpen] = useState(true);
  const [marker, setMarker] = useState<google.maps.marker.AdvancedMarkerElement | null>(null);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<boolean>(false);

  const markerRef = useCallback((m: google.maps.marker.AdvancedMarkerElement | null) => {
    setMarker(m);
  }, []);

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === CLINIC_QUERY || inFlightRef.current) return;

    let cancelled = false;
    inFlightRef.current = true;

    placesLib.Place.searchByText({
      textQuery: CLINIC_QUERY,
      fields: ['location', 'displayName', 'formattedAddress'],
      maxResultCount: 1,
    })
      .then((res: { places?: google.maps.places.Place[] }) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = CLINIC_QUERY;
        const first = res.places?.[0];
        if (first?.location) {
          setResolved({
            position: {
              lat: first.location.lat(),
              lng: first.location.lng(),
            },
            title: first.displayName || CONTACT.addressLine1,
            address: first.formattedAddress || CONTACT.addressFull,
          });
        } else {
          setPlaceFailed(true);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = CLINIC_QUERY;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setPlaceFailed(true);
      })
      .finally(() => {
        if (!cancelled) {
          inFlightRef.current = false;
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const embedUrl = `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
    apiKey
  )}&q=${encodeURIComponent(CLINIC_QUERY)}&language=pt-BR&region=BR&zoom=16`;

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE || placeFailed) {
    return (
      <iframe
        title="Mapa de localização — Espaço Vincular - Metropolitan, Arapiraca"
        src={embedUrl}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  if (!resolved) {
    return (
      <div className="w-full h-full bg-[#F2F6F4] flex flex-col items-center justify-center gap-2 text-sm text-[#0E5A52]/80 px-4 text-center">
        <MapPin className="w-5 h-5 text-[#118C59] animate-pulse" aria-hidden="true" />
        <span>Carregando mapa de localização em Arapiraca...</span>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={resolved.position}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={resolved.position}
        title={resolved.title}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#0E5A52" borderColor="#093A35" glyphColor="#1ECB7F" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-left text-[#0E5A52]">
            <p className="font-semibold text-sm leading-snug">{CONTACT.addressLine1}</p>
            <p className="text-xs text-[#475569] mt-1 leading-relaxed">
              {CONTACT.addressLine2}, {CONTACT.addressDistrict}
            </p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#118C59] hover:underline"
            >
              <span>Como chegar</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function ClinicLocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="mt-6 bg-white border border-[#0E5A52]/10 rounded-[20px] overflow-hidden shadow-[0_14px_38px_-16px_rgba(14,90,82,0.1)]">
      <div className="h-[320px] sm:h-[360px] w-full relative bg-[#F2F6F4]">
        {apiKey ? (
          <APIProvider apiKey={apiKey} language="pt-BR" region="BR" libraries={['places', 'marker']}>
            <ClinicMapCanvas apiKey={apiKey} />
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center text-[#475569]">
            <MapPin className="w-6 h-6 text-[#118C59]" aria-hidden="true" />
            <p className="text-sm font-medium text-[#0E5A52]">{CONTACT.addressFull}</p>
          </div>
        )}
      </div>

      <div className="p-5 sm:px-6 sm:py-4 border-t border-[#0E5A52]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
        <div className="text-left">
          <p className="text-sm font-semibold text-[#0E5A52]">{CONTACT.addressLine1}</p>
          <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
            {CONTACT.addressLine2}, {CONTACT.addressDistrict}
          </p>
        </div>

        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0E5A52] text-white text-xs sm:text-sm font-semibold hover:bg-[#118C59] transition-colors shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Como chegar no Google Maps</span>
        </a>
      </div>
    </div>
  );
}
