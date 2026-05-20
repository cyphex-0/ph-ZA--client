import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, BookOpen, Clock, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const TutorCard = ({ tutor }) => {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }} className="h-full">
      <Card className="h-full flex flex-col overflow-hidden shadow-md hover:shadow-lg transition-all border border-border/50 relative">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent"></div>
        <div className="absolute top-3 right-3 z-20 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          {tutor.teachingMode}
        </div>
        
        <div className="pt-6 px-6 pb-2 flex items-start gap-4 relative z-10">
          <div className="shrink-0">
            <img 
              src={tutor.photoUrl} 
              alt={tutor.tutorName} 
              className="w-20 h-20 rounded-full object-cover border-4 border-background shadow-sm"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/150x150/e2e8f0/1e293b?text=No+Image';
              }}
            />
          </div>
          
          <div className="flex-grow pt-1">
            <CardTitle className="text-xl font-bold line-clamp-1 leading-tight mb-1">
              {tutor.tutorName}
            </CardTitle>
            <div className="text-muted-foreground font-medium text-sm flex items-center gap-1.5 mb-2">
              <BookOpen className="w-3.5 h-3.5 text-primary/70" /> 
              <span className="line-clamp-1">{tutor.subject}</span>
            </div>
            <div className="inline-flex items-center bg-secondary px-2.5 py-0.5 rounded-full text-sm font-bold text-foreground">
              <DollarSign className="w-3.5 h-3.5 mr-0.5 opacity-70" />
              {tutor.hourlyFee}<span className="text-muted-foreground text-xs font-normal ml-0.5">/hr</span>
            </div>
          </div>
        </div>
        
        <CardContent className="flex-grow flex flex-col gap-2 text-sm pb-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="truncate">{tutor.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4 shrink-0" />
            <span className="truncate">{tutor.availableDays} ({tutor.availableTimeSlot})</span>
          </div>
          <div className="mt-auto pt-4">
            <div className="bg-muted/50 p-3 rounded-md text-xs space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Experience:</span>
                <span className="font-medium">{tutor.experience}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Slots Left:</span>
                <span className={`font-medium ${tutor.totalSlot <= 0 ? 'text-destructive font-bold' : 'text-primary'}`}>
                  {tutor.totalSlot > 0 ? tutor.totalSlot : 'Full'}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="pt-0">
          <Button asChild className="w-full">
            <Link to={`/tutor/${tutor._id}`}>Book Session</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default TutorCard;
