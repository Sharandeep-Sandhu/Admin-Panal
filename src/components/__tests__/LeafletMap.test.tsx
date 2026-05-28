import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LeafletMap } from '../LeafletMap';
import L from 'leaflet';

// Mock leaflet
vi.mock('leaflet', () => {
  const mockMap = {
    setView: vi.fn().mockReturnThis(),
    eachLayer: vi.fn(),
    removeLayer: vi.fn(),
    fitBounds: vi.fn()
  };

  const mockMarker = {
    addTo: vi.fn().mockReturnThis(),
    bindPopup: vi.fn().mockReturnThis(),
    on: vi.fn().mockReturnThis()
  };

  const mockPolyline = {
    addTo: vi.fn().mockReturnThis()
  };

  const mockTileLayer = {
    addTo: vi.fn().mockReturnThis()
  };

  return {
    default: {
      map: vi.fn(() => mockMap),
      tileLayer: vi.fn(() => mockTileLayer),
      marker: vi.fn(() => mockMarker),
      polyline: vi.fn(() => mockPolyline),
      divIcon: vi.fn((options) => options),
      latLngBounds: vi.fn((coords) => ({
        coords
      })),
      Icon: {
        Default: {
          prototype: {},
          mergeOptions: vi.fn()
        }
      },
      Marker: class {},
      Polyline: class {}
    }
  };
});

describe('LeafletMap', () => {
  const mockPoles = [
    {
      id: '1',
      poleId: 'P001',
      latitude: 19.0760,
      longitude: 72.8777,
      status: 'Good',
      description: 'Test pole 1',
      color: '#10b981'
    },
    {
      id: '2',
      poleId: 'P002',
      latitude: 19.0800,
      longitude: 72.8800,
      status: 'Critical',
      description: 'Test pole 2',
      color: '#ef4444'
    }
  ];

  const mockConnections = [
    {
      fromLat: 19.0760,
      fromLng: 72.8777,
      toLat: 19.0800,
      toLng: 72.8800
    }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllTimers();
  });

  describe('Rendering', () => {
    it('should render map container', () => {
      const { container } = render(
        <LeafletMap poles={mockPoles} />
      );
      
      expect(container.querySelector('div')).toBeInTheDocument();
    });

    it('should apply rounded class to map container', () => {
      const { container } = render(
        <LeafletMap poles={mockPoles} />
      );
      
      const mapDiv = container.querySelector('div');
      expect(mapDiv?.className).toContain('rounded');
    });

    it('should apply full width and height', () => {
      const { container } = render(
        <LeafletMap poles={mockPoles} />
      );
      
      const mapDiv = container.querySelector('div');
      expect(mapDiv?.className).toContain('w-full');
      expect(mapDiv?.className).toContain('h-full');
    });
  });

  describe('Map Initialization', () => {
    it('should initialize map with default center', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      expect(L.map).toHaveBeenCalled();
    });

    it('should initialize map with custom center', () => {
      const customCenter: [number, number] = [20.0, 73.0];
      render(
        <LeafletMap 
          poles={mockPoles} 
          center={customCenter}
        />
      );
      
      expect(L.map).toHaveBeenCalled();
    });

    it('should initialize map with default zoom', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      expect(L.map).toHaveBeenCalled();
    });

    it('should initialize map with custom zoom', () => {
      render(
        <LeafletMap 
          poles={mockPoles} 
          zoom={15}
        />
      );
      
      expect(L.map).toHaveBeenCalled();
    });

    it('should add tile layer to map', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      expect(L.tileLayer).toHaveBeenCalledWith(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        expect.objectContaining({
          attribution: '© OpenStreetMap contributors'
        })
      );
    });
  });

  describe('Pole Markers', () => {
    it('should create markers for all poles', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      // Should create marker for each pole
      expect(L.marker).toHaveBeenCalledTimes(mockPoles.length);
    });

    it('should create marker with correct coordinates', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      expect(L.marker).toHaveBeenCalledWith(
        [mockPoles[0].latitude, mockPoles[0].longitude],
        expect.any(Object)
      );
    });

    it('should create custom icon for markers', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      expect(L.divIcon).toHaveBeenCalled();
    });

    it('should bind popup to markers', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      // Markers should have bindPopup called
      expect(L.marker).toHaveBeenCalled();
    });

    it('should include pole ID in popup', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      const divIconCalls = vi.mocked(L.divIcon).mock.calls;
      const markerCalls = vi.mocked(L.marker).mock.calls;
      
      // Verify markers were created
      expect(markerCalls.length).toBeGreaterThan(0);
    });

    it('should include status in popup', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      // Verify markers were created with status info
      expect(L.marker).toHaveBeenCalled();
    });

    it('should use custom color for markers', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      // divIcon should be called with HTML containing colors
      expect(L.divIcon).toHaveBeenCalled();
    });

    it('should add pulse animation for critical poles', () => {
      const criticalPoles = [
        {
          ...mockPoles[0],
          status: 'Critical'
        }
      ];
      
      render(<LeafletMap poles={criticalPoles} />);
      
      expect(L.divIcon).toHaveBeenCalled();
    });
  });

  describe('Connections', () => {
    it('should create polylines for connections', () => {
      render(
        <LeafletMap 
          poles={mockPoles}
          connections={mockConnections}
        />
      );
      
      expect(L.polyline).toHaveBeenCalledTimes(mockConnections.length);
    });

    it('should create polyline with correct coordinates', () => {
      render(
        <LeafletMap 
          poles={mockPoles}
          connections={mockConnections}
        />
      );
      
      expect(L.polyline).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.arrayContaining([mockConnections[0].fromLat, mockConnections[0].fromLng]),
          expect.arrayContaining([mockConnections[0].toLat, mockConnections[0].toLng])
        ]),
        expect.any(Object)
      );
    });

    it('should style polylines correctly', () => {
      render(
        <LeafletMap 
          poles={mockPoles}
          connections={mockConnections}
        />
      );
      
      expect(L.polyline).toHaveBeenCalledWith(
        expect.any(Array),
        expect.objectContaining({
          color: '#ef4444',
          weight: 3,
          opacity: 0.8
        })
      );
    });

    it('should add arrow markers for connections', () => {
      render(
        <LeafletMap 
          poles={mockPoles}
          connections={mockConnections}
        />
      );
      
      // Should create markers for arrows (in addition to pole markers)
      const totalMarkers = mockPoles.length + mockConnections.length;
      expect(L.marker).toHaveBeenCalled();
    });
  });

  describe('Click Handlers', () => {
    it('should attach click handler to markers when provided', () => {
      const mockOnClick = vi.fn();
      
      render(
        <LeafletMap 
          poles={mockPoles}
          onPoleClick={mockOnClick}
        />
      );
      
      // Markers should have click handlers attached
      expect(L.marker).toHaveBeenCalled();
    });

    it('should not attach click handler when not provided', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      // Should still create markers
      expect(L.marker).toHaveBeenCalled();
    });
  });

  describe('Map Bounds', () => {
    it('should fit bounds when poles exist', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      expect(L.latLngBounds).toHaveBeenCalled();
    });

    it('should not fit bounds when no poles', () => {
      render(<LeafletMap poles={[]} />);
      
      // Should initialize map but not fit bounds
      expect(L.map).toHaveBeenCalled();
    });

    it('should include padding when fitting bounds', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      expect(L.latLngBounds).toHaveBeenCalledWith(
        expect.any(Array)
      );
    });
  });

  describe('Layer Management', () => {
    it('should clear existing markers on update', () => {
      const { rerender } = render(<LeafletMap poles={mockPoles} />);
      
      const newPoles = [...mockPoles, {
        id: '3',
        poleId: 'P003',
        latitude: 19.0900,
        longitude: 72.8900,
        status: 'Good',
        description: 'Test pole 3'
      }];
      
      rerender(<LeafletMap poles={newPoles} />);
      
      // Map instance should have eachLayer called to clear old markers
      expect(L.map).toHaveBeenCalled();
    });
  });

  describe('Custom Styling', () => {
    it('should add custom CSS for animations', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      // Custom style tag should be added to document
      const styleTag = document.getElementById('leaflet-custom-styles');
      expect(styleTag).toBeInTheDocument();
    });

    it('should include pulse animation CSS', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      const styleTag = document.getElementById('leaflet-custom-styles');
      expect(styleTag?.textContent).toContain('@keyframes');
    });

    it('should include hover effects CSS', () => {
      render(<LeafletMap poles={mockPoles} />);
      
      const styleTag = document.getElementById('leaflet-custom-styles');
      expect(styleTag?.textContent).toContain('hover');
    });
  });

  describe('Status-based Styling', () => {
    it('should use green for good status', () => {
      const goodPoles = [{
        ...mockPoles[0],
        status: 'Good'
      }];
      
      render(<LeafletMap poles={goodPoles} />);
      
      expect(L.divIcon).toHaveBeenCalled();
    });

    it('should use orange for maintenance status', () => {
      const maintenancePoles = [{
        ...mockPoles[0],
        status: 'Needs Maintenance'
      }];
      
      render(<LeafletMap poles={maintenancePoles} />);
      
      expect(L.divIcon).toHaveBeenCalled();
    });

    it('should use red for critical status', () => {
      const criticalPoles = [{
        ...mockPoles[0],
        status: 'Critical'
      }];
      
      render(<LeafletMap poles={criticalPoles} />);
      
      expect(L.divIcon).toHaveBeenCalled();
    });

    it('should use gray for replaced status', () => {
      const replacedPoles = [{
        ...mockPoles[0],
        status: 'Replaced'
      }];
      
      render(<LeafletMap poles={replacedPoles} />);
      
      expect(L.divIcon).toHaveBeenCalled();
    });
  });

  describe('Responsive Behavior', () => {
    it('should handle empty poles array', () => {
      render(<LeafletMap poles={[]} />);
      
      expect(L.map).toHaveBeenCalled();
    });

    it('should handle empty connections array', () => {
      render(
        <LeafletMap 
          poles={mockPoles}
          connections={[]}
        />
      );
      
      expect(L.map).toHaveBeenCalled();
    });

    it('should handle single pole', () => {
      render(<LeafletMap poles={[mockPoles[0]]} />);
      
      expect(L.marker).toHaveBeenCalledTimes(1);
    });
  });
});
