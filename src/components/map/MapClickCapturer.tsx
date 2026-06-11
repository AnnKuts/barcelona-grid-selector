import React from 'react';
import { useMapEvents } from 'react-leaflet';

interface MapClickCapturerProps {
  onClick?: () => void;
}

const MapClickCapturer: React.FC<MapClickCapturerProps> = ({ onClick }) => {
  useMapEvents({
    click: () => onClick?.(),
  });
  return null;
};

export default MapClickCapturer;
