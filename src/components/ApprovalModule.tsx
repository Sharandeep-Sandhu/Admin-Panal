import { useState } from 'react';
import { PageLayout } from './PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Check, X, Eye } from 'lucide-react';
import { mockPoles, mockPoleTypes, mockRegions, mockZones, mockCircles, mockDivisions } from '../lib/mockData';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
// import { toast } from 'sonner@2.0.3';
import { toast } from "sonner";

interface ApprovalModuleProps {
  onBackToDashboard: () => void;
}

interface PendingItem {
  id: string;
  type: 'pole' | 'connection' | 'update';
  poleId: string;
  requestedBy: string;
  requestDate: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  data: any;
}

export function ApprovalModule({ onBackToDashboard }: ApprovalModuleProps) {
  // Mock pending approvals
  const [pendingItems, setPendingItems] = useState<PendingItem[]>([
    {
      id: '1',
      type: 'pole',
      poleId: 'MUM-AND-011',
      requestedBy: 'Rajesh Kumar',
      requestDate: '2024-02-08',
      description: 'New pole entry in Andheri area',
      status: 'pending',
      data: {
        poleTypeId: '1',
        regionId: '1',
        zoneId: '2',
        circleId: '1',
        divisionId: '1',
        status: 'Good',
        latitude: 19.1176,
        longitude: 72.8737
      }
    },
    {
      id: '2',
      type: 'update',
      poleId: 'MUM-DAD-001',
      requestedBy: 'Priya Sharma',
      requestDate: '2024-02-07',
      description: 'Status update from Critical to Replaced',
      status: 'pending',
      data: {
        oldStatus: 'Critical',
        newStatus: 'Replaced'
      }
    },
    {
      id: '3',
      type: 'connection',
      poleId: 'MUM-AND-001 → MUM-AND-011',
      requestedBy: 'Amit Patel',
      requestDate: '2024-02-06',
      description: 'New connection between poles',
      status: 'pending',
      data: {
        fromPoleId: '1',
        toPoleId: '11'
      }
    },
    {
      id: '4',
      type: 'pole',
      poleId: 'PUN-KOT-002',
      requestedBy: 'Suresh Desai',
      requestDate: '2024-02-05',
      description: 'New pole entry in Kothrud area',
      status: 'pending',
      data: {
        poleTypeId: '2',
        regionId: '2',
        zoneId: '3',
        circleId: '5',
        divisionId: '6',
        status: 'Good',
        latitude: 18.5084,
        longitude: 73.8087
      }
    }
  ]);

  const [selectedItem, setSelectedItem] = useState<PendingItem | null>(null);
  const [approvalAction, setApprovalAction] = useState<'approve' | 'reject' | null>(null);
  const [comments, setComments] = useState('');

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'pole': return 'bg-blue-100 text-blue-800';
      case 'connection': return 'bg-purple-100 text-purple-800';
      case 'update': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleApprove = (item: PendingItem) => {
    setSelectedItem(item);
    setApprovalAction('approve');
    setComments('');
  };

  const handleReject = (item: PendingItem) => {
    setSelectedItem(item);
    setApprovalAction('reject');
    setComments('');
  };

  const handleConfirmAction = () => {
    if (selectedItem && approvalAction) {
      setPendingItems(pendingItems.map(item => 
        item.id === selectedItem.id 
          ? { ...item, status: approvalAction === 'approve' ? 'approved' : 'rejected' }
          : item
      ));
      
      toast.success(
        approvalAction === 'approve' 
          ? `Request approved successfully` 
          : `Request rejected`
      );
      
      setSelectedItem(null);
      setApprovalAction(null);
      setComments('');
    }
  };

  const pendingCount = pendingItems.filter(item => item.status === 'pending').length;
  const approvedCount = pendingItems.filter(item => item.status === 'approved').length;
  const rejectedCount = pendingItems.filter(item => item.status === 'rejected').length;

  const getRegionName = (id: string) => mockRegions.find(r => r.id === id)?.name || '-';
  const getZoneName = (id: string) => mockZones.find(z => z.id === id)?.name || '-';
  const getCircleName = (id: string) => mockCircles.find(c => c.id === id)?.name || '-';
  const getDivisionName = (id: string) => mockDivisions.find(d => d.id === id)?.name || '-';
  const getPoleTypeName = (id: string) => mockPoleTypes.find(pt => pt.id === id)?.name || '-';

  return (
    <PageLayout
      title="Approval"
      description="Approve pending pole entries and changes"
      onBackToDashboard={onBackToDashboard}
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-600">Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-orange-600">{pendingCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-600">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-green-600">{approvedCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-600">Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-red-600">{rejectedCount}</div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Items Table */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Approvals</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Pole ID</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Request Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingItems.map(item => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Badge className={getTypeBadge(item.type)}>
                      {item.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.poleId}</TableCell>
                  <TableCell>{item.requestedBy}</TableCell>
                  <TableCell>{item.requestDate}</TableCell>
                  <TableCell className="max-w-xs truncate">{item.description}</TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        item.status === 'pending' ? 'bg-orange-100 text-orange-800' :
                        item.status === 'approved' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {item.status === 'pending' ? (
                      <div className="flex gap-1 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedItem(item);
                            setApprovalAction(null);
                          }}
                        >
                          <Eye className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-green-600 hover:text-green-700"
                          onClick={() => handleApprove(item)}
                        >
                          <Check className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleReject(item)}
                        >
                          <X className="size-4" />
                        </Button>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500">-</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View/Approval Dialog */}
      <Dialog 
        open={!!selectedItem} 
        onOpenChange={() => {
          setSelectedItem(null);
          setApprovalAction(null);
          setComments('');
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {approvalAction === 'approve' ? 'Approve Request' : 
               approvalAction === 'reject' ? 'Reject Request' : 
               'Request Details'}
            </DialogTitle>
            <DialogDescription>
              {approvalAction === 'approve' ? 'Confirm approval of this request' : 
               approvalAction === 'reject' ? 'Provide reason for rejection' : 
               'Review the request details'}
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-gray-600">Request Type</Label>
                  <Badge className={getTypeBadge(selectedItem.type)}>
                    {selectedItem.type}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Pole ID</Label>
                  <p>{selectedItem.poleId}</p>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Requested By</Label>
                  <p>{selectedItem.requestedBy}</p>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Request Date</Label>
                  <p>{selectedItem.requestDate}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-sm text-gray-600">Description</Label>
                <p className="mt-2">{selectedItem.description}</p>
              </div>

              {selectedItem.type === 'pole' && (
                <div className="border-t pt-4">
                  <Label className="text-sm text-gray-600 mb-2 block">Pole Details</Label>
                  <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded">
                    <div>
                      <p className="text-sm text-gray-600">Pole Type</p>
                      <p>{getPoleTypeName(selectedItem.data.poleTypeId)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <p>{selectedItem.data.status}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Region</p>
                      <p>{getRegionName(selectedItem.data.regionId)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Zone</p>
                      <p>{getZoneName(selectedItem.data.zoneId)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Circle</p>
                      <p>{getCircleName(selectedItem.data.circleId)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Division</p>
                      <p>{getDivisionName(selectedItem.data.divisionId)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Latitude</p>
                      <p>{selectedItem.data.latitude}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Longitude</p>
                      <p>{selectedItem.data.longitude}</p>
                    </div>
                  </div>
                </div>
              )}

              {selectedItem.type === 'update' && (
                <div className="border-t pt-4">
                  <Label className="text-sm text-gray-600 mb-2 block">Update Details</Label>
                  <div className="bg-gray-50 p-4 rounded">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Old Status</p>
                        <Badge className="bg-red-100 text-red-800 mt-1">
                          {selectedItem.data.oldStatus}
                        </Badge>
                      </div>
                      <div className="text-2xl text-gray-400">→</div>
                      <div>
                        <p className="text-sm text-gray-600">New Status</p>
                        <Badge className="bg-gray-100 text-gray-800 mt-1">
                          {selectedItem.data.newStatus}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {approvalAction && (
                <div className="border-t pt-4">
                  <Label>Comments {approvalAction === 'reject' && '(Required)'}</Label>
                  <Textarea
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder={
                      approvalAction === 'approve' 
                        ? 'Add any comments (optional)' 
                        : 'Provide reason for rejection'
                    }
                    rows={3}
                    className="mt-2"
                  />
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            {approvalAction ? (
              <>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setApprovalAction(null);
                    setComments('');
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleConfirmAction}
                  disabled={approvalAction === 'reject' && !comments.trim()}
                  variant={approvalAction === 'approve' ? 'default' : 'destructive'}
                >
                  {approvalAction === 'approve' ? 'Confirm Approval' : 'Confirm Rejection'}
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedItem(null)}
                >
                  Close
                </Button>
                {selectedItem?.status === 'pending' && (
                  <>
                    <Button 
                      variant="destructive"
                      onClick={() => setApprovalAction('reject')}
                    >
                      <X className="size-4 mr-2" />
                      Reject
                    </Button>
                    <Button onClick={() => setApprovalAction('approve')}>
                      <Check className="size-4 mr-2" />
                      Approve
                    </Button>
                  </>
                )}
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
