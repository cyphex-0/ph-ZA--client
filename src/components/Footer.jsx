import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary text-primary-foreground p-1 rounded-md">
                <span className="font-bold tracking-tighter">MQ</span>
              </div>
              <span className="font-bold text-xl">MediQueue</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Simplifying the tutor booking process by eliminating manual scheduling and preventing time slot conflicts.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Learning Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/tutors" className="hover:text-primary transition-colors">Find a Tutor</Link></li>
              <li><Link to="/tutors" className="hover:text-primary transition-colors">Book a Session</Link></li>
              <li><Link to="/tutors" className="hover:text-primary transition-colors">Online Classes</Link></li>
              <li><Link to="/tutors" className="hover:text-primary transition-colors">Offline Mentorship</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact & Social</h3>
            <ul className="space-y-2 text-sm text-muted-foreground mb-4">
              <li>Email: support@mediqueue.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Learning Street, Edu City</li>
            </ul>
            <div className="flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="sr-only">X</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
                <span className="sr-only">Facebook</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} MediQueue. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
