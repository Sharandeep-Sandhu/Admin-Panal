import { useState } from 'react';
import { PageLayout } from './PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Search, Eye, MapPin } from 'lucide-react';
import { mockPoles, mockPoleTypes, mockRegions, mockZones, mockCircles, mockDivisions } from '../lib/mockData';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { LeafletMap } from './LeafletMap';

interface ViewPolesModuleProps {
  onBackToDashboard: () => void;
}

export function ViewPolesModule({ onBackToDashboard }: ViewPolesModuleProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPole, setSelectedPole] = useState<string | null>(null);

  const filteredPoles = mockPoles.filter(pole => {
    const searchLower = searchTerm.toLowerCase();
    return pole.poleId.toLowerCase().includes(searchLower) ||
           pole.description.toLowerCase().includes(searchLower);
  });

  const getRegionName = (id: string) => mockRegions.find(r => r.id === id)?.name || '-';
  const getZoneName = (id: string) => mockZones.find(z => z.id === id)?.name || '-';
  const getCircleName = (id: string) => mockCircles.find(c => c.id === id)?.name || '-';
  const getDivisionName = (id: string) => mockDivisions.find(d => d.id === id)?.name || '-';
  const getPoleTypeName = (id: string) => mockPoleTypes.find(pt => pt.id === id)?.name || '-';
  const getPoleTypeColor = (id: string) => mockPoleTypes.find(pt => pt.id === id)?.color || '#3b82f6';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Good': return 'bg-green-100 text-green-800';
      case 'Needs Maintenance': return 'bg-orange-100 text-orange-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'Replaced': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const selectedPoleData = selectedPole ? mockPoles.find(p => p.id === selectedPole) : null;

  const selectedPoleForMap = selectedPoleData ? [{
    id: selectedPoleData.id,
    poleId: selectedPoleData.poleId,
    latitude: selectedPoleData.latitude,
    longitude: selectedPoleData.longitude,
    status: selectedPoleData.status,
    description: selectedPoleData.description,
    color: getPoleTypeColor(selectedPoleData.poleTypeId)
  }] : [];

  return (
    <PageLayout
      title="View Poles"
      description="View all poles and their details"
      onBackToDashboard={onBackToDashboard}
    >
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>All Poles</CardTitle>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  placeholder="Search poles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pole ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Zone</TableHead>
                  <TableHead>Circle</TableHead>
                  <TableHead>Division</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPoles.map(pole => (
                  <TableRow key={pole.id}>
                    <TableCell>{pole.poleId}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div
                          className="size-3 rounded"
                          style={{ backgroundColor: getPoleTypeColor(pole.poleTypeId) }}
                        />
                        {getPoleTypeName(pole.poleTypeId)}
                      </div>
                    </TableCell>
                    <TableCell>{getRegionName(pole.regionId)}</TableCell>
                    <TableCell>{getZoneName(pole.zoneId)}</TableCell>
                    <TableCell>{getCircleName(pole.circleId)}</TableCell>
                    <TableCell>{getDivisionName(pole.divisionId)}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(pole.status)}>
                        {pole.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {pole.latitude.toFixed(4)}, {pole.longitude.toFixed(4)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedPole(pole.id)}
                      >
                        <Eye className="size-4 mr-2" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {filteredPoles.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No poles found matching your search.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pole Details Dialog */}
      <Dialog open={!!selectedPole} onOpenChange={() => setSelectedPole(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Pole Details</DialogTitle>
            <DialogDescription>
              Complete information about {selectedPoleData?.poleId}
            </DialogDescription>
          </DialogHeader>
          {selectedPoleData && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-gray-600">Pole ID</Label>
                  <p>{selectedPoleData.poleId}</p>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Pole Type</Label>
                  <div className="flex items-center gap-2">
                    <div
                      className="size-3 rounded"
                      style={{ backgroundColor: getPoleTypeColor(selectedPoleData.poleTypeId) }}
                    />
                    <p>{getPoleTypeName(selectedPoleData.poleTypeId)}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Status</Label>
                  <Badge className={getStatusColor(selectedPoleData.status)}>
                    {selectedPoleData.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Created Date</Label>
                  <p>{selectedPoleData.createdAt}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-sm text-gray-600">Location Details</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div>
                    <p className="text-sm text-gray-600">Region</p>
                    <p>{getRegionName(selectedPoleData.regionId)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Zone</p>
                    <p>{getZoneName(selectedPoleData.zoneId)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Circle</p>
                    <p>{getCircleName(selectedPoleData.circleId)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Division</p>
                    <p>{getDivisionName(selectedPoleData.divisionId)}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-sm text-gray-600">Coordinates</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div>
                    <p className="text-sm text-gray-600">Latitude</p>
                    <p>{selectedPoleData.latitude}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Longitude</p>
                    <p>{selectedPoleData.longitude}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-sm text-gray-600">Description</Label>
                <p className="mt-2">{selectedPoleData.description}</p>
              </div>

              <div className="border-t pt-4">
                <Label className="text-sm text-gray-600 mb-2 block">Location on Map</Label>
                <div className="h-64 rounded-lg overflow-hidden">
                  <LeafletMap 
                    poles={selectedPoleForMap}
                    center={[selectedPoleData.latitude, selectedPoleData.longitude]}
                    zoom={15}
                  />
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}

function Label({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <label className={`block ${className}`}>{children}</label>;
}
