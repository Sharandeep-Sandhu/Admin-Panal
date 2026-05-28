import { useState } from 'react';
import { PageLayout } from './PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { LeafletMap } from './LeafletMap';
import { mockPoles, mockPoleTypes, mockRegions, mockZones, mockCircles, mockDivisions, mockPoleConnections } from '../lib/mockData';
import { Cable } from 'lucide-react';
// import { toast } from 'sonner@2.0.3';
import { toast } from "sonner";

interface ConnectPolesModuleProps {
  onBackToDashboard: () => void;
}

export function ConnectPolesModule({ onBackToDashboard }: ConnectPolesModuleProps) {
  const [filters, setFilters] = useState({
    regionId: '',
    zoneId: '',
    circleId: '',
    divisionId: ''
  });

  const [selectedPoleTypes, setSelectedPoleTypes] = useState<string[]>(
    mockPoleTypes.map(pt => pt.id)
  );

  const [selectedPoles, setSelectedPoles] = useState<string[]>([]);
  const [connections, setConnections] = useState(mockPoleConnections);

  const filteredZones = mockZones.filter(z => !filters.regionId || z.regionId === filters.regionId);
  const filteredCircles = mockCircles.filter(c => 
    (!filters.regionId || c.regionId === filters.regionId) &&
    (!filters.zoneId || c.zoneId === filters.zoneId)
  );
  const filteredDivisions = mockDivisions.filter(d => 
    (!filters.regionId || d.regionId === filters.regionId) &&
    (!filters.zoneId || d.zoneId === filters.zoneId) &&
    (!filters.circleId || d.circleId === filters.circleId)
  );

  const filteredPoles = mockPoles.filter(pole => {
    if (filters.regionId && pole.regionId !== filters.regionId) return false;
    if (filters.zoneId && pole.zoneId !== filters.zoneId) return false;
    if (filters.circleId && pole.circleId !== filters.circleId) return false;
    if (filters.divisionId && pole.divisionId !== filters.divisionId) return false;
    if (!selectedPoleTypes.includes(pole.poleTypeId)) return false;
    return true;
  });

  const mapPoles = filteredPoles.map(pole => {
    const poleType = mockPoleTypes.find(pt => pt.id === pole.poleTypeId);
    return {
      id: pole.id,
      poleId: pole.poleId,
      latitude: pole.latitude,
      longitude: pole.longitude,
      status: pole.status,
      description: pole.description,
      color: poleType?.color
    };
  });

  const mapConnections = connections
    .filter(conn => {
      const fromPole = mockPoles.find(p => p.id === conn.fromPoleId);
      const toPole = mockPoles.find(p => p.id === conn.toPoleId);
      return fromPole && toPole && 
             filteredPoles.some(p => p.id === fromPole.id) && 
             filteredPoles.some(p => p.id === toPole.id);
    })
    .map(conn => {
      const fromPole = mockPoles.find(p => p.id === conn.fromPoleId)!;
      const toPole = mockPoles.find(p => p.id === conn.toPoleId)!;
      return {
        fromLat: fromPole.latitude,
        fromLng: fromPole.longitude,
        toLat: toPole.latitude,
        toLng: toPole.longitude
      };
    });

  const handlePoleTypeToggle = (poleTypeId: string) => {
    setSelectedPoleTypes(prev => 
      prev.includes(poleTypeId) 
        ? prev.filter(id => id !== poleTypeId)
        : [...prev, poleTypeId]
    );
  };

  const handlePoleClick = (poleId: string) => {
    setSelectedPoles(prev => {
      if (prev.includes(poleId)) {
        return prev.filter(id => id !== poleId);
      } else if (prev.length < 2) {
        const newSelected = [...prev, poleId];
        if (newSelected.length === 2) {
          // Auto-connect when two poles are selected
          const pole1 = mockPoles.find(p => p.id === newSelected[0]);
          const pole2 = mockPoles.find(p => p.id === newSelected[1]);
          toast.success(`Connected ${pole1?.poleId} to ${pole2?.poleId}`);
        }
        return newSelected;
      }
      return prev;
    });
  };

  const handleConnectPoles = () => {
    if (selectedPoles.length === 2) {
      const newConnection = {
        id: Date.now().toString(),
        fromPoleId: selectedPoles[0],
        toPoleId: selectedPoles[1],
        createdAt: new Date().toISOString()
      };
      setConnections([...connections, newConnection]);
      
      const pole1 = mockPoles.find(p => p.id === selectedPoles[0]);
      const pole2 = mockPoles.find(p => p.id === selectedPoles[1]);
      toast.success(`Connected ${pole1?.poleId} to ${pole2?.poleId}`);
      setSelectedPoles([]);
    } else {
      toast.error('Please select exactly 2 poles to connect');
    }
  };

  return (
    <PageLayout
      title="Connect Poles"
      description="View and connect poles according to network connections"
      onBackToDashboard={onBackToDashboard}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-250px)]">
        {/* Left Sidebar */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Region</Label>
                <Select
                  value={filters.regionId || undefined}
                  onValueChange={(value) => setFilters({ 
                    regionId: value, 
                    zoneId: '', 
                    circleId: '', 
                    divisionId: '' 
                  })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Regions" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockRegions.map(r => (
                      <SelectItem key={r.id} value={r.id}>
                        {r.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Zone</Label>
                <Select
                  value={filters.zoneId || undefined}
                  onValueChange={(value) => setFilters({ 
                    ...filters, 
                    zoneId: value, 
                    circleId: '', 
                    divisionId: '' 
                  })}
                  disabled={!filters.regionId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Zones" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredZones.map(z => (
                      <SelectItem key={z.id} value={z.id}>
                        {z.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Circle</Label>
                <Select
                  value={filters.circleId || undefined}
                  onValueChange={(value) => setFilters({ 
                    ...filters, 
                    circleId: value, 
                    divisionId: '' 
                  })}
                  disabled={!filters.zoneId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Circles" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredCircles.map(c => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Division</Label>
                <Select
                  value={filters.divisionId || undefined}
                  onValueChange={(value) => setFilters({ ...filters, divisionId: value })}
                  disabled={!filters.circleId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Divisions" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredDivisions.map(d => (
                      <SelectItem key={d.id} value={d.id}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Pole Types */}
          <Card>
            <CardHeader>
              <CardTitle>Pole Types</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockPoleTypes.map(poleType => (
                <div key={poleType.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`pole-type-${poleType.id}`}
                    checked={selectedPoleTypes.includes(poleType.id)}
                    onCheckedChange={() => handlePoleTypeToggle(poleType.id)}
                  />
                  <Label
                    htmlFor={`pole-type-${poleType.id}`}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <div
                      className="size-4 rounded"
                      style={{ backgroundColor: poleType.color }}
                    />
                    <span>{poleType.name}</span>
                  </Label>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Connection Control */}
          <Card>
            <CardHeader>
              <CardTitle>Connect Poles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-600">
                Click on poles on the map to select them. Select 2 poles to create a connection.
              </p>
              <div className="space-y-2">
                <div className="text-sm">
                  Selected: <span>{selectedPoles.length}/2</span>
                </div>
                {selectedPoles.map((poleId, index) => {
                  const pole = mockPoles.find(p => p.id === poleId);
                  return (
                    <div key={poleId} className="text-sm bg-blue-50 p-2 rounded">
                      {index + 1}. {pole?.poleId}
                    </div>
                  );
                })}
              </div>
              <Button 
                className="w-full" 
                onClick={handleConnectPoles}
                disabled={selectedPoles.length !== 2}
              >
                <Cable className="size-4 mr-2" />
                Create Connection
              </Button>
              {selectedPoles.length > 0 && (
                <Button 
                  variant="outline" 
                  className="w-full" 
                  onClick={() => setSelectedPoles([])}
                >
                  Clear Selection
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Total Poles:</span>
                <span>{filteredPoles.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Connections:</span>
                <span>{mapConnections.length}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Map Panel */}
        <div className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Network Map</CardTitle>
            </CardHeader>
            <CardContent className="h-[calc(100%-80px)]">
              <LeafletMap 
                poles={mapPoles} 
                connections={mapConnections}
                onPoleClick={handlePoleClick}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}