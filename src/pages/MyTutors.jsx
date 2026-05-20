import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthProvider';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Trash2, Edit } from 'lucide-react';
import toast from 'react-hot-toast';

const MyTutors = () => {
  const { user } = useAuth();
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [updateData, setUpdateData] = useState({});
  const [updateLoading, setUpdateLoading] = useState(false);

  const fetchMyTutors = useCallback(async () => {
    try {
      const { data } = await api.get(`/tutors/my-tutors/${user.email}`);
      setTutors(data);
    } catch (error) {
      toast.error('Failed to fetch your tutors');
    } finally {
      setLoading(false);
    }
  }, [user.email]);

  useEffect(() => {
    fetchMyTutors();
  }, [fetchMyTutors]);

  const handleUpdateClick = (tutor) => {
    setSelectedTutor(tutor);
    setUpdateData({
      tutorName: tutor.tutorName,
      photoUrl: tutor.photoUrl,
      subject: tutor.subject,
      availableDays: tutor.availableDays,
      availableTimeSlot: tutor.availableTimeSlot,
      hourlyFee: tutor.hourlyFee,
      totalSlot: tutor.totalSlot,
      sessionStartDate: new Date(tutor.sessionStartDate).toISOString().split('T')[0],
      institution: tutor.institution,
      experience: tutor.experience,
      location: tutor.location,
      teachingMode: tutor.teachingMode,
    });
    setIsUpdateOpen(true);
  };

  const handleUpdateChange = (e) => {
    setUpdateData({ ...updateData, [e.target.id]: e.target.value });
  };

  const handleUpdateSelectChange = (field, value) => {
    setUpdateData({ ...updateData, [field]: value });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    try {
      const payload = {
        ...updateData,
        hourlyFee: Number(updateData.hourlyFee),
        totalSlot: Number(updateData.totalSlot),
      };
      await api.put(`/tutors/${selectedTutor._id}`, payload);
      toast.success('Tutor updated successfully');
      setIsUpdateOpen(false);
      fetchMyTutors();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update tutor');
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleDeleteClick = (tutor) => {
    setSelectedTutor(tutor);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await api.delete(`/tutors/${selectedTutor._id}`);
      toast.success('Tutor deleted successfully');
      setIsDeleteOpen(false);
      fetchMyTutors();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete tutor');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center md:text-left">
        <h1 className="text-3xl font-bold mb-2">My Tutors</h1>
        <p className="text-muted-foreground">Manage the tutor profiles you have created.</p>
      </div>

      {loading ? (
        <Spinner />
      ) : tutors.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-lg border border-border/50">
          <h3 className="text-2xl font-bold mb-2">No tutors found</h3>
          <p className="text-muted-foreground mb-4">You haven't created any tutor profiles yet.</p>
        </div>
      ) : (
        <div className="bg-card border rounded-lg overflow-x-auto shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tutor Name</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Fee/Hr</TableHead>
                <TableHead>Slots</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tutors.map((tutor) => (
                <TableRow key={tutor._id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <img src={tutor.photoUrl} alt={tutor.tutorName} className="w-10 h-10 rounded-full object-cover" />
                      {tutor.tutorName}
                    </div>
                  </TableCell>
                  <TableCell>{tutor.subject}</TableCell>
                  <TableCell>{tutor.location}</TableCell>
                  <TableCell>${tutor.hourlyFee}</TableCell>
                  <TableCell>{tutor.totalSlot}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="icon" onClick={() => handleUpdateClick(tutor)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="icon" onClick={() => handleDeleteClick(tutor)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={isUpdateOpen} onOpenChange={setIsUpdateOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Update Tutor Profile</DialogTitle>
            <DialogDescription>
              Make changes to your tutor profile here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdateSubmit} className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tutorName">Tutor Name</Label>
                <Input id="tutorName" value={updateData.tutorName} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="photoUrl">Photo URL</Label>
                <Input id="photoUrl" type="url" value={updateData.photoUrl} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject / Category</Label>
                <Select value={updateData.subject} onValueChange={(value) => handleUpdateSelectChange('subject', value)} required>
                  <SelectTrigger><SelectValue placeholder="Select a subject" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Biology">Biology</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="History">History</SelectItem>
                    <SelectItem value="Art">Art</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="teachingMode">Teaching Mode</Label>
                <Select value={updateData.teachingMode} onValueChange={(value) => handleUpdateSelectChange('teachingMode', value)} required>
                  <SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Online">Online</SelectItem>
                    <SelectItem value="Offline">Offline</SelectItem>
                    <SelectItem value="Both">Both</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="availableDays">Available Days</Label>
                <Input id="availableDays" value={updateData.availableDays} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="availableTimeSlot">Available Time Slot</Label>
                <Input id="availableTimeSlot" value={updateData.availableTimeSlot} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hourlyFee">Hourly Fee ($)</Label>
                <Input id="hourlyFee" type="number" min="0" value={updateData.hourlyFee} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalSlot">Total Slots</Label>
                <Input id="totalSlot" type="number" min="0" value={updateData.totalSlot} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sessionStartDate">Session Start Date</Label>
                <Input id="sessionStartDate" type="date" value={updateData.sessionStartDate} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="institution">Institution</Label>
                <Input id="institution" value={updateData.institution} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Experience</Label>
                <Input id="experience" value={updateData.experience} onChange={handleUpdateChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" value={updateData.location} onChange={handleUpdateChange} required />
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setIsUpdateOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={updateLoading}>
                {updateLoading ? 'Saving...' : 'Save changes'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {selectedTutor?.tutorName}'s profile? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button type="button" variant="outline" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
            <Button type="button" variant="destructive" onClick={handleDeleteConfirm}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyTutors;
