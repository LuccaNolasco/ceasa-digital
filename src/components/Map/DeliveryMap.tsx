import React, { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { Icon, LatLngTuple } from 'leaflet';
import { MapPin, Navigation, Package, CheckCircle, Clock } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix para ícones do Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = new Icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Ícones customizados usando SVG
const createSVGIcon = (color: string, iconType: 'pickup' | 'delivery' | 'current') => {
  let iconPath = '';
  
  switch (iconType) {
    case 'pickup':
      // Ícone de pacote
      iconPath = '<rect x="8" y="10" width="16" height="12" rx="2" fill="white" stroke="white" stroke-width="1"/><path d="M12 10V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="white" stroke-width="2" fill="none"/>';
      break;
    case 'delivery':
      // Ícone de casa
      iconPath = '<path d="M16 6L10 12v10h4v-6h4v6h4V12L16 6z" fill="white"/>';
      break;
    case 'current':
      // Ícone de caminhão
      iconPath = '<rect x="6" y="14" width="12" height="6" rx="1" fill="white"/><circle cx="10" cy="22" r="2" fill="white"/><circle cx="20" cy="22" r="2" fill="white"/><rect x="18" y="12" width="6" height="8" rx="1" fill="white"/>';
      break;
  }
  
  const svgString = `
    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="${color}" stroke="#fff" stroke-width="2"/>
      ${iconPath}
    </svg>
  `;
  
  return new Icon({
    iconUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

const pickupIcon = createSVGIcon('#10b981', 'pickup');
const deliveryIcon = createSVGIcon('#f59e0b', 'delivery');
const currentLocationIcon = createSVGIcon('#3b82f6', 'current');

interface DeliveryPoint {
  id: string;
  type: 'pickup' | 'delivery' | 'current';
  coordinates: LatLngTuple;
  address: string;
  customerName?: string;
  status: 'pending' | 'completed' | 'current';
  estimatedTime?: string;
  items?: Array<{
    name: string;
    quantity: number;
  }>;
}

interface DeliveryMapProps {
  deliveryPoints: DeliveryPoint[];
  currentLocation?: LatLngTuple;
  onNavigateToPoint?: (point: DeliveryPoint) => void;
  routeProgress?: number; // 0-100
  isNavigating?: boolean;
}

// Componente para atualizar a posição atual
const LocationUpdater: React.FC<{ position: LatLngTuple }> = ({ position }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(position, map.getZoom());
  }, [map, position]);
  
  return null;
};

const DeliveryMap: React.FC<DeliveryMapProps> = ({
  deliveryPoints,
  currentLocation,
  onNavigateToPoint,
  routeProgress = 0,
  isNavigating = false
}) => {
  const [mapCenter, setMapCenter] = useState<LatLngTuple>([-14.8647, -40.8384]); // Vitória da Conquista
  const [routeCoordinates, setRouteCoordinates] = useState<LatLngTuple[]>([]);

  // Coordenadas de exemplo para Vitória da Conquista
  const defaultPoints: DeliveryPoint[] = [
    {
      id: '1',
      type: 'pickup',
      coordinates: [-14.8647, -40.8384], // Centro de Vitória da Conquista
      address: 'CEASA Vitória da Conquista - Av. Juracy Magalhães, 1000',
      status: 'completed'
    },
    {
      id: '2',
      type: 'delivery',
      coordinates: [-14.8567, -40.8284], // Bairro próximo
      address: 'Rua das Flores, 123 - Candeias, Vitória da Conquista',
      customerName: 'Maria Silva',
      status: 'pending',
      estimatedTime: '15 min',
      items: [
        { name: 'Tomate Cereja Orgânico', quantity: 2 },
        { name: 'Alface Crespa', quantity: 3 }
      ]
    },
    {
      id: '3',
      type: 'delivery',
      coordinates: [-14.8727, -40.8184], // Outro bairro
      address: 'Av. Bartolomeu de Gusmão, 456 - Centro, Vitória da Conquista',
      customerName: 'João Santos',
      status: 'pending',
      estimatedTime: '25 min',
      items: [
        { name: 'Cenoura Orgânica', quantity: 1 },
        { name: 'Batata Doce', quantity: 2 }
      ]
    }
  ];

  const points = deliveryPoints.length > 0 ? deliveryPoints : defaultPoints;
  const currentPos = useMemo(() => currentLocation || [-14.8607, -40.8334] as LatLngTuple, [currentLocation]); // Posição atual simulada

  useEffect(() => {
    // Simular rota entre os pontos
    const coordinates: LatLngTuple[] = [];
    
    // Adicionar posição atual
    coordinates.push(currentPos);
    
    // Adicionar pontos de entrega na ordem
    points
      .filter(p => p.type !== 'current')
      .sort((a, b) => (a.status === 'completed' ? -1 : 1))
      .forEach(point => {
        coordinates.push(point.coordinates);
      });
    
    setRouteCoordinates(coordinates);
    
    // Centralizar mapa baseado nos pontos
    if (coordinates.length > 0) {
      const avgLat = coordinates.reduce((sum, coord) => sum + coord[0], 0) / coordinates.length;
      const avgLng = coordinates.reduce((sum, coord) => sum + coord[1], 0) / coordinates.length;
      setMapCenter([avgLat, avgLng]);
    }
  }, [points, currentPos]);

  const getIcon = (point: DeliveryPoint) => {
    switch (point.type) {
      case 'pickup':
        return pickupIcon;
      case 'delivery':
        return deliveryIcon;
      case 'current':
        return currentLocationIcon;
      default:
        return DefaultIcon;
    }
  };



  const formatItems = (items?: Array<{name: string; quantity: number}>) => {
    if (!items) return '';
    return items.map(item => `${item.quantity}x ${item.name}`).join(', ');
  };

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={mapCenter}
        zoom={13}
        className="w-full h-full rounded-xl"
        style={{ minHeight: '400px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Atualizar posição do mapa */}
        <LocationUpdater position={currentPos} />
        
        {/* Rota */}
        {routeCoordinates.length > 1 && (
          <Polyline
            positions={routeCoordinates}
            pathOptions={{ 
              color: isNavigating ? '#3b82f6' : '#10b981',
              weight: 4,
              opacity: 0.8,
              dashArray: isNavigating ? '10, 5' : undefined
            }}
          />
        )}
        
        {/* Marcador da posição atual */}
        <Marker position={currentPos} icon={currentLocationIcon}>
          <Popup>
            <div className="text-center">
              <div className="flex items-center gap-2 mb-2">
                <Navigation className="text-blue-600" size={16} />
                <span className="font-semibold">Sua Localização</span>
              </div>
              {isNavigating && (
                <div className="text-sm text-gray-600">
                  Navegando - {Math.round(routeProgress)}% concluído
                </div>
              )}
            </div>
          </Popup>
        </Marker>
        
        {/* Marcadores dos pontos de entrega */}
        {points.map((point) => (
          <Marker
            key={point.id}
            position={point.coordinates}
            icon={getIcon(point)}
          >
            <Popup maxWidth={300}>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  {point.type === 'pickup' ? (
                    <Package className="text-green-600" size={16} />
                  ) : (
                    <MapPin className="text-amber-600" size={16} />
                  )}
                  <span className="font-semibold text-gray-800">
                    {point.type === 'pickup' ? 'Ponto de Retirada' : 'Entrega'}
                  </span>
                  {point.status === 'completed' && (
                    <CheckCircle className="text-green-600" size={16} />
                  )}
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 mb-1">Endereço:</p>
                  <p className="text-sm font-medium text-gray-800">{point.address}</p>
                </div>
                
                {point.customerName && (
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Cliente:</p>
                    <p className="text-sm font-medium text-gray-800">{point.customerName}</p>
                  </div>
                )}
                
                {point.estimatedTime && point.status === 'pending' && (
                  <div className="flex items-center gap-1">
                    <Clock className="text-gray-500" size={14} />
                    <span className="text-sm text-gray-600">Tempo estimado: {point.estimatedTime}</span>
                  </div>
                )}
                
                {point.items && point.items.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Itens:</p>
                    <p className="text-xs text-gray-700">{formatItems(point.items)}</p>
                  </div>
                )}
                
                {onNavigateToPoint && point.status === 'pending' && (
                  <button
                    onClick={() => onNavigateToPoint(point)}
                    className="w-full mt-2 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Navigation size={14} />
                    Navegar
                  </button>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {/* Status da navegação */}
      {isNavigating && (
        <div className="absolute top-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border">
          <div className="flex items-center gap-3">
            <Navigation className="text-blue-600 animate-pulse" size={20} />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">Navegando para destino</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${routeProgress}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-bold text-blue-600">{Math.round(routeProgress)}%</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliveryMap;
