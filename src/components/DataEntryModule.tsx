import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Upload, Save } from 'lucide-react';
import { LeafletMap } from './LeafletMap';
import { PageLayout } from './PageLayout';
import { Pole, PoleStatus } from '../types';
import { mockPoles, mockPoleTypes, mockRegions, mockZones, mockCircles, mockDivisions } from '../lib/mockData';
// import { toast } from 'sonner@2.0.3';
import { toast } from "sonner";


interface DataEntryModuleProps {
  onBackToDashboard: () => void;
}

export function DataEntryModule({ onBackToDashboard }: DataEntryModuleProps) {
  const [poles, setPoles] = useState<Pole[]>(mockPoles);
  const [activeTab, setActiveTab] = useState<'manual' | 'csv'>('manual');
  
  // Form state
  const [formData, setFormData] = useState<Partial<Pole>>({
    poleId: '',
    poleTypeId: '',
    regionId: '',
    zoneId: '',
    circleId: '',
    divisionId: '',
    status: 'Good',
    description: '',
    latitude: 19.0760,
    longitude: 72.8777
  });

  const filteredZones = mockZones.filter(z => z.regionId === formData.regionId);
  const filteredCircles = mockCircles.filter(c => 
    c.zoneId === formData.zoneId && c.regionId === formData.regionId
  );
  const filteredDivisions = mockDivisions.filter(d => 
    d.circleId === formData.circleId && d.zoneId === formData.zoneId && d.regionId === formData.regionId
  );

  const handleSavePole = () => {
    if (!formData.poleId || !formData.poleTypeId || !formData.regionId || 
        !formData.zoneId || !formData.circleId || !formData.divisionId) {
      toast.error('Please fill all required fields');
      return;
    }

    const newPole: Pole = {
      ...formData as Pole,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };

    setPoles([...poles, newPole]);
    toast.success('Pole added successfully');
    
    // Reset form
    setFormData({
      poleId: '',
      poleTypeId: '',
      regionId: '',
      zoneId: '',
      circleId: '',
      divisionId: '',
      status: 'Good',
      description: '',
      latitude: 19.0760,
      longitude: 72.8777
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Simulate CSV processing
      toast.success(`File "${file.name}" uploaded successfully`);
      toast.info('CSV processing is simulated in this demo');
    }
  };

  const mapPoles = poles.map(pole => {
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

  return (
    <PageLayout
      title="Data Entry"
      description="Add new poles manually or upload via CSV"
      onBackToDashboard={onBackToDashboard}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-250px)]">
        {/* Left Sidebar */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto">
          <Card>
            <CardHeader>
              <CardTitle>Entry Method</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant={activeTab === 'manual' ? 'default' : 'outline'}
                className="w-full justify-start"
                onClick={() => setActiveTab('manual')}
              >
                Manual Entry
              </Button>
              <Button
                variant={activeTab === 'csv' ? 'default' : 'outline'}
                className="w-full justify-start"
                onClick={() => setActiveTab('csv')}
              >
                Upload CSV
              </Button>
            </CardContent>
          </Card>

          {activeTab === 'manual' ? (
            <Card>
              <CardHeader>
                <CardTitle>Pole Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Pole ID *</Label>
                  <Input
                    value={formData.poleId}
                    onChange={(e) => setFormData({ ...formData, poleId: e.target.value })}
                    placeholder="e.g., MUM-AND-001"
                  />
                </div>

                <div>
                  <Label>Pole Type *</Label>
                  <Select
                    value={formData.poleTypeId}
                    onValueChange={(value) => setFormData({ ...formData, poleTypeId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select pole type" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockPoleTypes.map(pt => (
                        <SelectItem key={pt.id} value={pt.id}>
                          {pt.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Region *</Label>
                  <Select
                    value={formData.regionId}
                    onValueChange={(value) => setFormData({ 
                      ...formData, 
                      regionId: value, 
                      zoneId: '', 
                      circleId: '', 
                      divisionId: '' 
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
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
                  <Label>Zone *</Label>
                  <Select
                    value={formData.zoneId}
                    onValueChange={(value) => setFormData({ 
                      ...formData, 
                      zoneId: value, 
                      circleId: '', 
                      divisionId: '' 
                    })}
                    disabled={!formData.regionId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select zone" />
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
                  <Label>Circle *</Label>
                  <Select
                    value={formData.circleId}
                    onValueChange={(value) => setFormData({ 
                      ...formData, 
                      circleId: value, 
                      divisionId: '' 
                    })}
                    disabled={!formData.zoneId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select circle" />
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
                  <Label>Division *</Label>
                  <Select
                    value={formData.divisionId}
                    onValueChange={(value) => setFormData({ ...formData, divisionId: value })}
                    disabled={!formData.circleId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select division" />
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

                <div>
                  <Label>Status *</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as PoleStatus })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Good">Good</SelectItem>
                      <SelectItem value="Needs Maintenance">Needs Maintenance</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="Replaced">Replaced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Latitude *</Label>
                  <Input
                    type="number"
                    step="0.000001"
                    value={formData.latitude}
                    onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) })}
                  />
                </div>

                <div>
                  <Label>Longitude *</Label>
                  <Input
                    type="number"
                    step="0.000001"
                    value={formData.longitude}
                    onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) })}
                  />
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter pole description"
                    rows={3}
                  />
                </div>

                <div>
                  <Label>Pole Image (Optional)</Label>
                  <Input type="file" accept="image/*" />
                </div>

                <Button className="w-full" onClick={handleSavePole}>
                  <Save className="size-4 mr-2" />
                  Save Pole
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Upload CSV File</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="size-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-sm text-gray-600 mb-4">
                    Upload a CSV file with pole data
                  </p>
                  <Input
                    type="file"
                    accept=".csv"
                    onChange={handleFileUpload}
                    className="max-w-xs mx-auto"
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg text-sm">
                  <p className="mb-2">CSV Format:</p>
                  <code className="block bg-white p-2 rounded text-xs">
                    poleId,poleType,region,zone,circle,division,status,latitude,longitude,description
                  </code>
                </div>

                <Button variant="outline" className="w-full">
                  Download Sample CSV
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Main Map Panel */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Poles Map View</CardTitle>
            </CardHeader>
            <CardContent className="h-[calc(100%-80px)]">
              <LeafletMap poles={mapPoles} />
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
