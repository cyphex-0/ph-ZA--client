import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthProvider';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const MyBookedSessions = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  const fetchBookings = useCallback(async () => {
    try {
      const { data } = await api.get(`/bookings/my-bookings/${user.email}`);
      setBookings(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch your booked sessions');
    } finally {
      setLoading(false);
    }
  }, [user.email]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBookings();
  }, [fetchBookings]);

  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setIsCancelOpen(true);
  };

  const handleCancelConfirm = async () => {
    try {
      await api.patch(`/bookings/${selectedBooking._id}`);
      toast.success('Session booking cancelled successfully');
      setIsCancelOpen(false);
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center md:text-left">
        <h1 className="text-3xl font-bold mb-2">My Booked Sessions</h1>
        <p className="text-muted-foreground">View and manage the sessions you have booked.</p>
      </div>

      {loading ? (
        <Spinner />
      ) : bookings.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-lg border border-border/50">
          <h3 className="text-2xl font-bold mb-2">No booked sessions</h3>
          <p className="text-muted-foreground mb-4">You haven't booked any tutor sessions yet.</p>
        </div>
      ) : (
        <div className="bg-card border rounded-lg overflow-x-auto shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tutor Name</TableHead>
                <TableHead>Your Phone</TableHead>
                <TableHead>Booking Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking._id}>
                  <TableCell className="font-medium">
                    {booking.tutorId?.tutorName || booking.tutorName}
                  </TableCell>
                  <TableCell>{booking.phone}</TableCell>
                  <TableCell>{new Date(booking.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      booking.status === 'Cancelled' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                    }`}>
                      {booking.status || 'Booked'}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="destructive" 
                      size="sm" 
                      onClick={() => handleCancelClick(booking)} 
                      className="gap-2"
                      disabled={booking.status === 'Cancelled'}
                    >
                      <XCircle className="h-4 w-4" /> Cancel
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={isCancelOpen} onOpenChange={setIsCancelOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirm Cancellation</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your session with {selectedBooking?.tutorName}? This will free up a slot for another student.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button type="button" variant="outline" onClick={() => setIsCancelOpen(false)}>Go Back</Button>
            <Button type="button" variant="destructive" onClick={handleCancelConfirm}>Cancel Session</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyBookedSessions;
