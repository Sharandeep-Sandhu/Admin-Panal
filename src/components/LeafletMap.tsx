import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapProps {
  poles: Array<{
    id: string;
    poleId: string;
    latitude: number;
    longitude: number;
    status: string;
    description: string;
    color?: string;
  }>;
  connections?: Array<{
    fromLat: number;
    fromLng: number;
    toLat: number;
    toLng: number;
  }>;
  onPoleClick?: (poleId: string) => void;
  center?: [number, number];
  zoom?: number;
}

export function LeafletMap({ poles, connections = [], onPoleClick, center = [19.0760, 72.8777], zoom = 11 }: MapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView(center, zoom);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(mapRef.current);
    }

    // Clear existing markers and polylines
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        mapRef.current?.removeLayer(layer);
      }
    });

    // Add markers for poles with custom image icon
    poles.forEach(pole => {
      const color = pole.color || '#3b82f6';
      
      // Determine status color
      let statusColor = '#10b981'; // Good - green
      if (pole.status === 'Needs Maintenance') statusColor = '#f59e0b'; // orange
      if (pole.status === 'Critical') statusColor = '#ef4444'; // red
      if (pole.status === 'Replaced') statusColor = '#6b7280'; // gray
      
      // Create custom HTML icon that looks like an electric pole
      const customIcon = L.divIcon({
        className: 'custom-pole-marker',
        html: `
          <div style="position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
            <!-- Pole shadow -->
            <div style="
              position: absolute;
              bottom: 0;
              width: 30px;
              height: 8px;
              background: rgba(0,0,0,0.2);
              border-radius: 50%;
              filter: blur(3px);
            "></div>
            
            <!-- Main pole structure -->
            <svg width="32" height="32" viewBox="0 0 32 32" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));">
              <!-- Pole base (wider at bottom) -->
              <path d="M 14 28 L 12 8 L 20 8 L 18 28 Z" fill="${statusColor}" stroke="white" stroke-width="1"/>
              
              <!-- Cross arms -->
              <rect x="6" y="10" width="20" height="2" rx="1" fill="${statusColor}" stroke="white" stroke-width="1"/>
              <rect x="8" y="15" width="16" height="1.5" rx="0.5" fill="${statusColor}" stroke="white" stroke-width="0.8"/>
              
              <!-- Insulators (small circles) -->
              <circle cx="7" cy="11" r="1.5" fill="white" stroke="${statusColor}" stroke-width="0.8"/>
              <circle cx="16" cy="11" r="1.5" fill="white" stroke="${statusColor}" stroke-width="0.8"/>
              <circle cx="25" cy="11" r="1.5" fill="white" stroke="${statusColor}" stroke-width="0.8"/>
              
              <!-- Wires -->
              <path d="M 7 12 Q 11 14, 16 12" stroke="${statusColor}" stroke-width="0.5" fill="none" opacity="0.6"/>
              <path d="M 16 12 Q 20 14, 25 12" stroke="${statusColor}" stroke-width="0.5" fill="none" opacity="0.6"/>
              
              <!-- Status indicator dot -->
              <circle cx="26" cy="6" r="3" fill="${statusColor}" stroke="white" stroke-width="1.5"/>
              
              <!-- Shine effect -->
              <ellipse cx="15" cy="16" rx="1" ry="4" fill="white" opacity="0.3"/>
            </svg>
            
            <!-- Pulse animation for critical poles -->
            ${pole.status === 'Critical' ? `
              <div style="
                position: absolute;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: ${statusColor};
                opacity: 0.4;
                animation: pulse 2s infinite;
              "></div>
              <style>
                @keyframes pulse {
                  0%, 100% { transform: scale(0.8); opacity: 0.4; }
                  50% { transform: scale(1.2); opacity: 0; }
                }
              </style>
            ` : ''}
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 35],
        popupAnchor: [0, -35]
      });

      const marker = L.marker([pole.latitude, pole.longitude], { icon: customIcon })
        .addTo(mapRef.current!)
        .bindPopup(`
          <div style="min-width: 180px; font-family: system-ui, -apple-system, sans-serif;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
              <div style="
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: ${statusColor};
              "></div>
              <strong style="font-size: 14px;">${pole.poleId}</strong>
            </div>
            <div style="
              display: inline-block;
              padding: 4px 8px;
              background: ${statusColor}20;
              color: ${statusColor};
              border-radius: 4px;
              font-size: 11px;
              font-weight: 500;
              margin-bottom: 6px;
            ">
              ${pole.status}
            </div>
            <p style="color: #666; font-size: 12px; margin: 4px 0 0 0; line-height: 1.4;">
              ${pole.description}
            </p>
          </div>
        `);

      if (onPoleClick) {
        marker.on('click', () => onPoleClick(pole.id));
      }
    });

    // Add polylines for connections with animated dashed lines
    connections.forEach(conn => {
      const polyline = L.polyline(
        [[conn.fromLat, conn.fromLng], [conn.toLat, conn.toLng]],
        { 
          color: '#ef4444', 
          weight: 3, 
          opacity: 0.8,
          dashArray: '10, 10',
          className: 'animated-connection'
        }
      ).addTo(mapRef.current!);

      // Add arrow to show direction
      const midpoint = [
        (conn.fromLat + conn.toLat) / 2,
        (conn.fromLng + conn.toLng) / 2
      ] as [number, number];

      const arrowIcon = L.divIcon({
        className: 'connection-arrow',
        html: `
          <div style="
            width: 0;
            height: 0;
            border-left: 5px solid transparent;
            border-right: 5px solid transparent;
            border-top: 8px solid #ef4444;
            filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));
          "></div>
        `,
        iconSize: [10, 8],
        iconAnchor: [5, 4]
      });

      L.marker(midpoint, { icon: arrowIcon }).addTo(mapRef.current!);
    });

    // Add custom CSS for animations
    if (!document.getElementById('leaflet-custom-styles')) {
      const style = document.createElement('style');
      style.id = 'leaflet-custom-styles';
      style.textContent = `
        .animated-connection {
          animation: dash 30s linear infinite;
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }
        .custom-pole-marker {
          transition: transform 0.2s ease;
        }
        .custom-pole-marker:hover {
          transform: scale(1.2);
          z-index: 1000 !important;
        }
      `;
      document.head.appendChild(style);
    }

    // Fit bounds if poles exist
    if (poles.length > 0) {
      const bounds = L.latLngBounds(poles.map(p => [p.latitude, p.longitude]));
      mapRef.current.fitBounds(bounds, { padding: [50, 50] });
    }

    return () => {
      // Cleanup is handled by checking if map exists before operations
    };
  }, [poles, connections, onPoleClick]);

  return <div ref={mapContainerRef} className="w-full h-full rounded-lg" />;
}
