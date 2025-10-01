import React from 'react';
import { Location, Stop } from '../types';
import { usePanAndZoom } from './usePanAndZoom';
import { ZoomInIcon, ZoomOutIcon, RefreshIcon } from './Icons';

interface RouteMapProps {
  route: Location[];
  currentLocation: Location;
  stops?: Stop[];
  className?: string;
}

const RouteMap: React.FC<RouteMapProps> = ({ route, currentLocation, stops = [], className = '' }) => {
  if (!route || route.length === 0) {
    return (
        <div className={`flex items-center justify-center h-full bg-gray-100 rounded-md ${className}`}>
            <p className="text-medium">No route data available.</p>
        </div>
    );
  }

  const padding = 20;
  const width = 500;
  const height = 500;
  
  const allPoints = [...route, ...stops.map(s => s.location)];
  const lats = allPoints.map(p => p.lat);
  const lngs = allPoints.map(p => p.lng);
  
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  
  const latRange = maxLat - minLat;
  const lngRange = maxLng - minLng;
  
  const { viewBox, panHandlers, reset, zoomIn, zoomOut, isPanning } = usePanAndZoom({
    initialWidth: width,
    initialHeight: height,
  });

  const effectiveLngRange = lngRange === 0 ? 0.01 : lngRange;
  const effectiveLatRange = latRange === 0 ? 0.01 : latRange;

  const scaleX = (width - 2 * padding) / effectiveLngRange;
  const scaleY = (height - 2 * padding) / effectiveLatRange;
  const scale = Math.min(scaleX, scaleY);

  const project = (loc: Location) => {
    let x = ((loc.lng - minLng) * scale) + padding;
    let y = ((maxLat - loc.lat) * scale) + padding;
    
    if (lngRange === 0) x = width / 2;
    if (latRange === 0) y = height / 2;

    return { x, y };
  };

  const points = route.map(project).map(p => `${p.x},${p.y}`).join(' ');
  const projectedStops = stops.map(stop => ({ ...project(stop.location), name: stop.name }));
  const currentPos = project(currentLocation);
  const startPos = project(route[0]);
  const endPos = project(route[route.length - 1]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <svg 
        viewBox={viewBox} 
        className={`bg-slate-100 rounded-lg border w-full h-full ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
        {...panHandlers}
      >
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="1" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.3"/>
          </filter>
          <filter id="halo" x="-50%" y="-50%" width="200%" height="200%">
            <feMorphology in="SourceAlpha" result="dilated" operator="dilate" radius="2" />
            <feFlood floodColor="white" result="flood" />
            <feComposite in="flood" in2="dilated" operator="in" result="outline" />
            <feMerge>
                <feMergeNode in="outline" />
                <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <image 
            href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/9/162/255" 
            width="100%" 
            height="100%" 
            preserveAspectRatio="xMidYMid slice" 
        />
        
        <polyline
          points={points}
          fill="none"
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={points}
          fill="none"
          stroke="#3B82F6"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        
        {projectedStops.map((stop, index) => (
          <g key={index} className="group cursor-pointer">
              <circle cx={stop.x} cy={stop.y} r="5" fill="#14B8A6" stroke="white" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <text 
                  x={stop.x} 
                  y={stop.y - 12} 
                  className="text-xs font-bold fill-black invisible group-hover:visible transition-opacity"
                  textAnchor="middle"
                  filter="url(#halo)"
                  style={{ pointerEvents: 'none' }}
              >
                  {stop.name}
              </text>
          </g>
        ))}

        <circle cx={startPos.x} cy={startPos.y} r="8" fill="#34d399" stroke="white" strokeWidth="2" vectorEffect="non-scaling-stroke" filter="url(#shadow)" />

        { (Math.abs(startPos.x - endPos.x) > 1 || Math.abs(startPos.y - endPos.y) > 1) &&
          <rect x={endPos.x - 7} y={endPos.y - 7} width="14" height="14" fill="#f87171" stroke="white" strokeWidth="2" transform={`rotate(45 ${endPos.x} ${endPos.y})`} vectorEffect="non-scaling-stroke" filter="url(#shadow)" />
        }

        <g filter="url(#shadow)">
          <circle cx={currentPos.x} cy={currentPos.y} r="10" fill="#14B8A6" stroke="white" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          <circle cx={currentPos.x} cy={currentPos.y} r="8" fill="none" stroke="#14B8A6" strokeWidth="3" vectorEffect="non-scaling-stroke">
              <animate attributeName="r" from="8" to="24" dur="1.5s" begin="0s" repeatCount="indefinite"/>
              <animate attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
      <div className="absolute bottom-3 right-3 flex flex-col space-y-2">
         <button onClick={zoomIn} className="p-2 bg-white rounded-md shadow-lg border hover:bg-gray-100"><ZoomInIcon className="w-5 h-5 text-dark"/></button>
         <button onClick={zoomOut} className="p-2 bg-white rounded-md shadow-lg border hover:bg-gray-100"><ZoomOutIcon className="w-5 h-5 text-dark"/></button>
         <button onClick={reset} className="p-2 bg-white rounded-md shadow-lg border hover:bg-gray-100"><RefreshIcon className="w-5 h-5 text-dark"/></button>
      </div>
    </div>
  );
};

export default RouteMap;