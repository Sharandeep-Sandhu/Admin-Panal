import { useState } from 'react';
import { PageLayout } from './PageLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Plus, Pencil, Trash2, Users, Zap, Globe, Radio, Circle as CircleIcon, Layers, ChevronRight } from 'lucide-react';
import { User, PoleType, Region, Zone, Circle, Division } from '../types';
import { mockUsers, mockPoleTypes, mockRegions, mockZones, mockCircles, mockDivisions } from '../lib/mockData';
// import { toast } from 'sonner@2.0.3';
import { toast } from "sonner";
// import { motion, AnimatePresence } from 'motion/react';
import { motion, AnimatePresence } from "framer-motion";

interface ManageModuleProps {
  onBackToDashboard: () => void;
}

type ManageSection = 'users' | 'poleTypes' | 'regions' | 'zones' | 'circles' | 'divisions';

export function ManageModule({ onBackToDashboard }: ManageModuleProps) {
  const [activeSection, setActiveSection] = useState<ManageSection>('users');
  
  // State for all entities
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [poleTypes, setPoleTypes] = useState<PoleType[]>(mockPoleTypes);
  const [regions, setRegions] = useState<Region[]>(mockRegions);
  const [zones, setZones] = useState<Zone[]>(mockZones);
  const [circles, setCircles] = useState<Circle[]>(mockCircles);
  const [divisions, setDivisions] = useState<Division[]>(mockDivisions);

  // Dialog states
  const [userDialog, setUserDialog] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: User }>({ open: false, mode: 'add' });
  const [poleTypeDialog, setPoleTypeDialog] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: PoleType }>({ open: false, mode: 'add' });
  const [regionDialog, setRegionDialog] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: Region }>({ open: false, mode: 'add' });
  const [zoneDialog, setZoneDialog] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: Zone }>({ open: false, mode: 'add' });
  const [circleDialog, setCircleDialog] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: Circle }>({ open: false, mode: 'add' });
  const [divisionDialog, setDivisionDialog] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: Division }>({ open: false, mode: 'add' });

  const sidebarItems = [
    { id: 'users' as ManageSection, icon: Users, label: 'Users', description: 'Manage system users', color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { id: 'poleTypes' as ManageSection, icon: Zap, label: 'Pole Types', description: 'Manage pole types', color: 'text-purple-600', bgColor: 'bg-purple-50' },
    { id: 'regions' as ManageSection, icon: Globe, label: 'Regions', description: 'Manage regions', color: 'text-green-600', bgColor: 'bg-green-50' },
    { id: 'zones' as ManageSection, icon: Radio, label: 'Zones', description: 'Manage zones', color: 'text-orange-600', bgColor: 'bg-orange-50' },
    { id: 'circles' as ManageSection, icon: CircleIcon, label: 'Circles', description: 'Manage circles', color: 'text-pink-600', bgColor: 'bg-pink-50' },
    { id: 'divisions' as ManageSection, icon: Layers, label: 'Divisions', description: 'Manage divisions', color: 'text-indigo-600', bgColor: 'bg-indigo-50' },
  ];

  // User Management
  const UserManagement = () => {
    const [formData, setFormData] = useState<Partial<User>>(
      userDialog.data || { name: '', email: '', contact: '', role: 'normal', password: '' }
    );

    const handleSave = () => {
      if (userDialog.mode === 'add') {
        const newUser: User = {
          ...formData as User,
          id: Date.now().toString()
        };
        setUsers([...users, newUser]);
        toast.success('User added successfully');
      } else {
        setUsers(users.map(u => u.id === formData.id ? formData as User : u));
        toast.success('User updated successfully');
      }
      setUserDialog({ open: false, mode: 'add' });
    };

    const handleDelete = (id: string) => {
      setUsers(users.filter(u => u.id !== id));
      toast.success('User deleted successfully');
    };

    return (
      <>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage system users and their roles</CardDescription>
              </div>
              <Button onClick={() => setUserDialog({ open: true, mode: 'add' })}>
                <Plus className="size-4 mr-2" />
                Add User
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map(user => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.contact}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded text-xs ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}>
                        {user.role}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setUserDialog({ open: true, mode: 'edit', data: user })}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(user.id)}
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={userDialog.open} onOpenChange={(open) => setUserDialog({ ...userDialog, open })}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{userDialog.mode === 'add' ? 'Add User' : 'Edit User'}</DialogTitle>
              <DialogDescription>Enter user details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <Label>Contact</Label>
                <Input
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
              <div>
                <Label>Role</Label>
                <Select
                  value={formData.role}
                  onValueChange={(value) => setFormData({ ...formData, role: value as 'admin' | 'normal' })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="normal">Normal User</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {userDialog.mode === 'add' && (
                <div>
                  <Label>Password</Label>
                  <Input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setUserDialog({ open: false, mode: 'add' })}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  };

  // Pole Type Management
  const PoleTypeManagement = () => {
    const [formData, setFormData] = useState<Partial<PoleType>>(
      poleTypeDialog.data || { name: '', description: '', color: '#3b82f6' }
    );

    const handleSave = () => {
      if (poleTypeDialog.mode === 'add') {
        const newPoleType: PoleType = {
          ...formData as PoleType,
          id: Date.now().toString()
        };
        setPoleTypes([...poleTypes, newPoleType]);
        toast.success('Pole type added successfully');
      } else {
        setPoleTypes(poleTypes.map(pt => pt.id === formData.id ? formData as PoleType : pt));
        toast.success('Pole type updated successfully');
      }
      setPoleTypeDialog({ open: false, mode: 'add' });
    };

    const handleDelete = (id: string) => {
      setPoleTypes(poleTypes.filter(pt => pt.id !== id));
      toast.success('Pole type deleted successfully');
    };

    return (
      <>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Pole Type Management</CardTitle>
                <CardDescription>Manage different types of poles</CardDescription>
              </div>
              <Button onClick={() => setPoleTypeDialog({ open: true, mode: 'add' })}>
                <Plus className="size-4 mr-2" />
                Add Pole Type
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Color</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {poleTypes.map(poleType => (
                  <TableRow key={poleType.id}>
                    <TableCell>{poleType.name}</TableCell>
                    <TableCell>{poleType.description}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div
                          className="size-6 rounded border"
                          style={{ backgroundColor: poleType.color }}
                        />
                        <span className="text-sm text-gray-600">{poleType.color}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPoleTypeDialog({ open: true, mode: 'edit', data: poleType })}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(poleType.id)}
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={poleTypeDialog.open} onOpenChange={(open) => setPoleTypeDialog({ ...poleTypeDialog, open })}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{poleTypeDialog.mode === 'add' ? 'Add Pole Type' : 'Edit Pole Type'}</DialogTitle>
              <DialogDescription>Enter pole type details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <Label>Color</Label>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-20"
                  />
                  <Input
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setPoleTypeDialog({ open: false, mode: 'add' })}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  };

  // Region Management
  const RegionManagement = () => {
    const [formData, setFormData] = useState<Partial<Region>>(
      regionDialog.data || { name: '', description: '' }
    );

    const handleSave = () => {
      if (regionDialog.mode === 'add') {
        const newRegion: Region = {
          ...formData as Region,
          id: Date.now().toString()
        };
        setRegions([...regions, newRegion]);
        toast.success('Region added successfully');
      } else {
        setRegions(regions.map(r => r.id === formData.id ? formData as Region : r));
        toast.success('Region updated successfully');
      }
      setRegionDialog({ open: false, mode: 'add' });
    };

    const handleDelete = (id: string) => {
      setRegions(regions.filter(r => r.id !== id));
      toast.success('Region deleted successfully');
    };

    return (
      <>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Region Management</CardTitle>
                <CardDescription>Manage geographical regions</CardDescription>
              </div>
              <Button onClick={() => setRegionDialog({ open: true, mode: 'add' })}>
                <Plus className="size-4 mr-2" />
                Add Region
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {regions.map(region => (
                  <TableRow key={region.id}>
                    <TableCell>{region.name}</TableCell>
                    <TableCell>{region.description}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setRegionDialog({ open: true, mode: 'edit', data: region })}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(region.id)}
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={regionDialog.open} onOpenChange={(open) => setRegionDialog({ ...regionDialog, open })}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{regionDialog.mode === 'add' ? 'Add Region' : 'Edit Region'}</DialogTitle>
              <DialogDescription>Enter region details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setRegionDialog({ open: false, mode: 'add' })}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  };

  // Zone Management
  const ZoneManagement = () => {
    const [formData, setFormData] = useState<Partial<Zone>>(
      zoneDialog.data || { name: '', description: '', regionId: '' }
    );

    const handleSave = () => {
      if (zoneDialog.mode === 'add') {
        const newZone: Zone = {
          ...formData as Zone,
          id: Date.now().toString()
        };
        setZones([...zones, newZone]);
        toast.success('Zone added successfully');
      } else {
        setZones(zones.map(z => z.id === formData.id ? formData as Zone : z));
        toast.success('Zone updated successfully');
      }
      setZoneDialog({ open: false, mode: 'add' });
    };

    const handleDelete = (id: string) => {
      setZones(zones.filter(z => z.id !== id));
      toast.success('Zone deleted successfully');
    };

    return (
      <>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Zone Management</CardTitle>
                <CardDescription>Manage zones within regions</CardDescription>
              </div>
              <Button onClick={() => setZoneDialog({ open: true, mode: 'add' })}>
                <Plus className="size-4 mr-2" />
                Add Zone
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {zones.map(zone => (
                  <TableRow key={zone.id}>
                    <TableCell>{zone.name}</TableCell>
                    <TableCell>{zone.description}</TableCell>
                    <TableCell>{regions.find(r => r.id === zone.regionId)?.name}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setZoneDialog({ open: true, mode: 'edit', data: zone })}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(zone.id)}
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={zoneDialog.open} onOpenChange={(open) => setZoneDialog({ ...zoneDialog, open })}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{zoneDialog.mode === 'add' ? 'Add Zone' : 'Edit Zone'}</DialogTitle>
              <DialogDescription>Enter zone details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <Label>Region</Label>
                <Select
                  value={formData.regionId}
                  onValueChange={(value) => setFormData({ ...formData, regionId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map(region => (
                      <SelectItem key={region.id} value={region.id}>
                        {region.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setZoneDialog({ open: false, mode: 'add' })}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  };

  // Circle Management
  const CircleManagement = () => {
    const [formData, setFormData] = useState<Partial<Circle>>(
      circleDialog.data || { name: '', description: '', regionId: '', zoneId: '' }
    );

    const filteredZones = zones.filter(z => z.regionId === formData.regionId);

    const handleSave = () => {
      if (circleDialog.mode === 'add') {
        const newCircle: Circle = {
          ...formData as Circle,
          id: Date.now().toString()
        };
        setCircles([...circles, newCircle]);
        toast.success('Circle added successfully');
      } else {
        setCircles(circles.map(c => c.id === formData.id ? formData as Circle : c));
        toast.success('Circle updated successfully');
      }
      setCircleDialog({ open: false, mode: 'add' });
    };

    const handleDelete = (id: string) => {
      setCircles(circles.filter(c => c.id !== id));
      toast.success('Circle deleted successfully');
    };

    return (
      <>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Circle Management</CardTitle>
                <CardDescription>Manage circles within zones</CardDescription>
              </div>
              <Button onClick={() => setCircleDialog({ open: true, mode: 'add' })}>
                <Plus className="size-4 mr-2" />
                Add Circle
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Zone</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {circles.map(circle => (
                  <TableRow key={circle.id}>
                    <TableCell>{circle.name}</TableCell>
                    <TableCell>{circle.description}</TableCell>
                    <TableCell>{regions.find(r => r.id === circle.regionId)?.name}</TableCell>
                    <TableCell>{zones.find(z => z.id === circle.zoneId)?.name}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCircleDialog({ open: true, mode: 'edit', data: circle })}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(circle.id)}
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={circleDialog.open} onOpenChange={(open) => setCircleDialog({ ...circleDialog, open })}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{circleDialog.mode === 'add' ? 'Add Circle' : 'Edit Circle'}</DialogTitle>
              <DialogDescription>Enter circle details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <Label>Region</Label>
                <Select
                  value={formData.regionId}
                  onValueChange={(value) => setFormData({ ...formData, regionId: value, zoneId: '' })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map(region => (
                      <SelectItem key={region.id} value={region.id}>
                        {region.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Zone</Label>
                <Select
                  value={formData.zoneId}
                  onValueChange={(value) => setFormData({ ...formData, zoneId: value })}
                  disabled={!formData.regionId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select zone" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredZones.map(zone => (
                      <SelectItem key={zone.id} value={zone.id}>
                        {zone.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCircleDialog({ open: false, mode: 'add' })}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  };

  // Division Management
  const DivisionManagement = () => {
    const [formData, setFormData] = useState<Partial<Division>>(
      divisionDialog.data || { name: '', description: '', regionId: '', zoneId: '', circleId: '' }
    );

    const filteredZones = zones.filter(z => z.regionId === formData.regionId);
    const filteredCircles = circles.filter(c => c.zoneId === formData.zoneId && c.regionId === formData.regionId);

    const handleSave = () => {
      if (divisionDialog.mode === 'add') {
        const newDivision: Division = {
          ...formData as Division,
          id: Date.now().toString()
        };
        setDivisions([...divisions, newDivision]);
        toast.success('Division added successfully');
      } else {
        setDivisions(divisions.map(d => d.id === formData.id ? formData as Division : d));
        toast.success('Division updated successfully');
      }
      setDivisionDialog({ open: false, mode: 'add' });
    };

    const handleDelete = (id: string) => {
      setDivisions(divisions.filter(d => d.id !== id));
      toast.success('Division deleted successfully');
    };

    return (
      <>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Division Management</CardTitle>
                <CardDescription>Manage divisions within circles</CardDescription>
              </div>
              <Button onClick={() => setDivisionDialog({ open: true, mode: 'add' })}>
                <Plus className="size-4 mr-2" />
                Add Division
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Zone</TableHead>
                  <TableHead>Circle</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {divisions.map(division => (
                  <TableRow key={division.id}>
                    <TableCell>{division.name}</TableCell>
                    <TableCell>{division.description}</TableCell>
                    <TableCell>{regions.find(r => r.id === division.regionId)?.name}</TableCell>
                    <TableCell>{zones.find(z => z.id === division.zoneId)?.name}</TableCell>
                    <TableCell>{circles.find(c => c.id === division.circleId)?.name}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDivisionDialog({ open: true, mode: 'edit', data: division })}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(division.id)}
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={divisionDialog.open} onOpenChange={(open) => setDivisionDialog({ ...divisionDialog, open })}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{divisionDialog.mode === 'add' ? 'Add Division' : 'Edit Division'}</DialogTitle>
              <DialogDescription>Enter division details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <Label>Region</Label>
                <Select
                  value={formData.regionId}
                  onValueChange={(value) => setFormData({ 
                    ...formData, 
                    regionId: value, 
                    zoneId: '', 
                    circleId: '', 
                    // divisionId: '' 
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
                  value={formData.zoneId}
                  onValueChange={(value) => setFormData({ 
                    ...formData, 
                    zoneId: value, 
                    circleId: '', 
                    // divisionId: '' 
                  })}
                  disabled={!formData.regionId}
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
                  value={formData.circleId}
                  onValueChange={(value) => setFormData({ ...formData, circleId: value })}
                  disabled={!formData.zoneId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Circles" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredCircles.map(circle => (
                      <SelectItem key={circle.id} value={circle.id}>
                        {circle.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDivisionDialog({ open: false, mode: 'add' })}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  };

  return (
    <PageLayout
      title="Manage"
      description="Manage users, pole types, regions, zones, circles, and divisions"
      onBackToDashboard={onBackToDashboard}
    >
      <div className="flex gap-6 h-[calc(100vh-12rem)]">
        {/* Modern Sidebar */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-80 shrink-0"
        >
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 h-full overflow-y-auto">
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-1">Management Sections</h3>
              <p className="text-sm text-gray-500">Select a section to manage</p>
            </div>
            
            <div className="space-y-2">
              {sidebarItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setActiveSection(item.id)}
                    className={`
                      w-full text-left p-4 rounded-xl transition-all duration-300 group relative overflow-hidden
                      ${isActive 
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30' 
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                      }
                    `}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeSection"
                        className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600"
                        initial={false}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    
                    <div className="relative flex items-center gap-4">
                      <div className={`
                        p-2.5 rounded-lg transition-all duration-300
                        ${isActive 
                          ? 'bg-white/20' 
                          : `${item.bgColor} ${item.color}`
                        }
                      `}>
                        <Icon className="size-5" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{item.label}</div>
                        <div className={`text-xs truncate transition-colors ${isActive ? 'text-blue-100' : 'text-gray-500'}`}>
                          {item.description}
                        </div>
                      </div>
                      
                      <ChevronRight className={`
                        size-4 transition-all duration-300
                        ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}
                      `} />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Main Content Panel */}
        <div className="flex-1 min-w-0 overflow-hidden">
          <div className="h-full overflow-y-auto">
            <AnimatePresence mode="wait">
              {activeSection === 'users' && (
                <motion.div
                  key="users"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <UserManagement />
                </motion.div>
              )}
              {activeSection === 'poleTypes' && (
                <motion.div
                  key="poleTypes"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <PoleTypeManagement />
                </motion.div>
              )}
              {activeSection === 'regions' && (
                <motion.div
                  key="regions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <RegionManagement />
                </motion.div>
              )}
              {activeSection === 'zones' && (
                <motion.div
                  key="zones"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ZoneManagement />
                </motion.div>
              )}
              {activeSection === 'circles' && (
                <motion.div
                  key="circles"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <CircleManagement />
                </motion.div>
              )}
              {activeSection === 'divisions' && (
                <motion.div
                  key="divisions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <DivisionManagement />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}