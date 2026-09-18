import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  HashRouter,
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import {
  Bell,
  BookOpenCheck,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
  FileBarChart,
  Filter,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  MonitorUp,
  Plus,
  QrCode,
  Search,
  Settings,
  ShieldCheck,
  Ticket,
  Trash2,
  Users,
  UserRound,
  X,
  Zap,
} from "lucide-react";

const INSTITUTION_OPTIONS = [
  "All India Institute of Medical Sciences, New Delhi",
  "Amity University, Noida",
  "Anna University, Chennai",
  "Banaras Hindu University, Varanasi",
  "Bennett University, Greater Noida",
  "Bharath Institute of Higher Education and Research, Chennai",
  "BITS Pilani",
  "BML Munjal University, Gurugram",
  "Calcutta University, Kolkata",
  "Chandigarh University, Mohali",
  "Christ University, Bengaluru",
  "College of Engineering, Pune",
  "Delhi Technological University, New Delhi",
  "Flame University, Pune",
  "GITAM University, Visakhapatnam",
  "Graphic Era University, Dehradun",
  "Guru Gobind Singh Indraprastha University, New Delhi",
  "Indian Institute of Science, Bengaluru",
  "Indian Institute of Space Science and Technology, Thiruvananthapuram",
  "Indian Institute of Technology Bombay",
  "Indian Institute of Technology Delhi",
  "Indian Institute of Technology Gandhinagar",
  "Indian Institute of Technology Guwahati",
  "Indian Institute of Technology Hyderabad",
  "Indian Institute of Technology Indore",
  "Indian Institute of Technology Kanpur",
  "Indian Institute of Technology Kharagpur",
  "Indian Institute of Technology Madras",
  "Indian Institute of Technology Mandi",
  "Indian Institute of Technology Patna",
  "Indian Institute of Technology Roorkee",
  "Indian Institute of Technology Ropar",
  "Indian Institute of Management Ahmedabad",
  "Indian Institute of Management Bangalore",
  "Indian Institute of Management Calcutta",
  "Indian Institute of Management Indore",
  "Indian Institute of Management Kozhikode",
  "Indian Institute of Management Lucknow",
  "Indian Institute of Management Udaipur",
  "Indian Statistical Institute, Kolkata",
  "International Institute of Information Technology, Hyderabad",
  "Jamia Millia Islamia, New Delhi",
  "Jawaharlal Nehru University, New Delhi",
  "Kalinga Institute of Industrial Technology, Bhubaneswar",
  "Lovely Professional University, Phagwara",
  "Maulana Azad National Institute of Technology, Bhopal",
  "Manipal Academy of Higher Education, Manipal",
  "National Institute of Fashion Technology, New Delhi",
  "National Institute of Technology Calicut",
  "National Institute of Technology Durgapur",
  "National Institute of Technology Karnataka, Surathkal",
  "National Institute of Technology Kurukshetra",
  "National Institute of Technology Rourkela",
  "National Institute of Technology Tiruchirappalli",
  "Netaji Subhas University of Technology, New Delhi",
  "Nirma University, Ahmedabad",
  "OP Jindal Global University, Sonipat",
  "Panjab University, Chandigarh",
  "PES University, Bengaluru",
  "Sardar Vallabhbhai National Institute of Technology, Surat",
  "Savitribai Phule Pune University, Pune",
  "Shiv Nadar University, Greater Noida",
  "Sikkim Manipal Institute of Technology, Gangtok",
  "SRM Institute of Science and Technology, Chennai",
  "St. Xavier’s College, Mumbai",
  "Symbiosis International University, Pune",
  "Tata Institute of Social Sciences, Mumbai",
  "Thapar Institute of Engineering and Technology, Patiala",
  "University of Delhi, New Delhi",
  "University of Hyderabad, Hyderabad",
  "University of Mumbai, Mumbai",
  "Vellore Institute of Technology, Vellore",
  "Visvesvaraya National Institute of Technology, Nagpur",
  "Xavier Institute of Management, Bhubaneswar",
  "XLRI – Xavier School of Management, Jamshedpur",
] as const;

function InstitutionSearch({
  id,
  value,
  onChange,
  placeholder = "Search Indian college or institution",
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const matches = value.trim()
    ? INSTITUTION_OPTIONS.filter((option) => option.toLowerCase().includes(value.trim().toLowerCase()))
    : INSTITUTION_OPTIONS;
  return (
    <div className="relative">
      <Input
        id={id}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        placeholder={placeholder}
        autoComplete="organization"
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-options`}
        aria-autocomplete="list"
      />
      {open && (
        <div
          id={`${id}-options`}
          role="listbox"
          className="absolute z-30 mt-1 max-h-52 w-full overflow-auto rounded-lg border bg-popover p-1 shadow-lg"
        >
          {matches.length ? (
            matches.map((option) => (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={option === value}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className="flex min-h-10 w-full items-center rounded-md px-3 text-left text-sm transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {option}
              </button>
            ))
          ) : (
            <p className="px-3 py-2 text-sm text-muted-foreground">No matching institute or company.</p>
          )}
        </div>
      )}
    </div>
  );
}
import type { GenMBUser } from "./types/genmb";
import {
  availableSeats,
  clearAllEvents,
  createSeatsForBoxes,
  deleteEvent,
  ensureSeedData,
  eventSeatBoxes,
  isRegistrationOpen,
  loadBookings,
  loadEvents,
  loadProfile,
  occupiedSeats,
  saveEvent,
  saveProfile,
  type BookingRecord,
  type EventRecord,
  type Seat,
  type SeatBox,
  type SeatStatus,
  type StudentProfile,
} from "./lib/data";
import { cn, formatDate, formatTime, initials } from "./lib/utils";
import { Button, EmptyState, Field, Input, SectionHeader } from "./components/UI";
import { ToastProvider, useToast } from "./components/ToastProvider";

type Role = "student" | "admin";
type AuthProvider = "google" | "password";
type RememberedAccount = Pick<GenMBUser, "id" | "email" | "name" | "picture"> & {
  provider: AuthProvider;
};
type AppContextValue = {
  user: GenMBUser | null;
  events: EventRecord[];
  eventsLoading: boolean;
  refreshEvents: () => Promise<void>;
  profile: StudentProfile | null;
  refreshProfile: () => Promise<void>;
};

const STUDENT_RETURN_PATH_KEY = "cms:student-registration-return-path";
const REMEMBERED_ACCOUNTS_KEY = "cms:remembered-accounts";

function readRememberedAccounts(): RememberedAccount[] {
  try {
    const stored = JSON.parse(window.localStorage.getItem(REMEMBERED_ACCOUNTS_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter(
      (account): account is RememberedAccount =>
        Boolean(account && typeof account.id === "string" && typeof account.email === "string"),
    );
  } catch {
    return [];
  }
}

function rememberAccount(user: GenMBUser, provider: AuthProvider) {
  const nextAccount: RememberedAccount = { ...user, provider };
  const accounts = [nextAccount, ...readRememberedAccounts().filter((account) => account.id !== user.id)].slice(0, 5);
  try {
    window.localStorage.setItem(REMEMBERED_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    /* Account suggestions remain optional when storage is unavailable. */
  }
  return accounts;
}

function isStudentReturnPath(value: unknown): value is string {
  return typeof value === "string" && (/^\/event\/[^/]+$/.test(value) || value === "/student/events");
}

function saveStudentReturnPath(path: string) {
  if (!isStudentReturnPath(path)) return;
  try {
    window.sessionStorage.setItem(STUDENT_RETURN_PATH_KEY, path);
  } catch {
    /* Session storage can be unavailable in restricted browser contexts. */
  }
}

function readStudentReturnPath() {
  try {
    const path = window.sessionStorage.getItem(STUDENT_RETURN_PATH_KEY);
    return isStudentReturnPath(path) ? path : null;
  } catch {
    return null;
  }
}

function clearStudentReturnPath() {
  try {
    window.sessionStorage.removeItem(STUDENT_RETURN_PATH_KEY);
  } catch {
    /* Nothing to clear when session storage is unavailable. */
  }
}

function studentLoginState(eventId: string) {
  return { afterLogin: `/event/${eventId}` };
}

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

function App() {
  const [user, setUser] = useState<GenMBUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  const refreshEvents = async () => {
    setEventsLoading(true);
    setLoadError("");
    try {
      await ensureSeedData();
      setEvents(await loadEvents());
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Unable to load events.");
    } finally {
      setEventsLoading(false);
    }
  };

  const refreshProfile = async () => {
    if (!user) {
      setProfile(null);
      return;
    }
    try {
      const fallback: StudentProfile = {
        name: user.name || "Campus Student",
        username: user.email.split("@")[0],
        email: user.email,
        department: "General Studies",
        year: "1st Year",
        picture: user.picture,
      };
      setProfile(await loadProfile(user.id, fallback));
    } catch (error) {
      setProfile(null);
    }
  };

  useEffect(() => {
    let mounted = true;
    window.genmb.auth
      .ready()
      .then(() => {
        if (mounted) {
          setUser(window.genmb.auth.getUser());
          setAuthLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setAuthLoading(false);
      });
    const unsubscribe = window.genmb.auth.onAuthStateChange((nextUser) => {
      if (mounted) setUser(nextUser);
    });
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  // KV is initialized only after the authentication SDK finishes restoring its session.
  // Loading data earlier can cause the first Create Event submission to race the SDK bootstrap.
  useEffect(() => {
    if (!authLoading) void refreshEvents();
  }, [authLoading]);
  // Keep every open dashboard in sync when a seat, layout, or event changes in another session.
  useEffect(() => {
    if (authLoading) return;
    const unsubscribe = window.genmb.realtime.subscribe("cms:events", () => {
      void refreshEvents();
    });
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refreshEvents();
    };
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      unsubscribe();
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [authLoading]);
  useEffect(() => {
    refreshProfile();
  }, [user?.id]);

  const context: AppContextValue = { user, events, eventsLoading, refreshEvents, profile, refreshProfile };
  return (
    <ToastProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/student/login" element={<AuthPage role="student" />} />
          <Route path="/admin/login" element={<AuthPage role="admin" />} />
          <Route path="/event/:eventId" element={<PublicEventPage {...context} />} />
          <Route
            path="/student/*"
            element={
              <ProtectedRoutes role="student" user={user} loading={authLoading}>
                <StudentArea {...context} />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoutes role="admin" user={user} loading={authLoading}>
                <AdminArea {...context} />
              </ProtectedRoutes>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </ToastProvider>
  );
}

function ProtectedRoutes({
  role,
  user,
  loading,
  children,
}: {
  role: Role;
  user: GenMBUser | null;
  loading: boolean;
  children: ReactNode;
}) {
  const [savedRole, setSavedRole] = useState<Role | null>(null);
  const [roleLoading, setRoleLoading] = useState(true);
  useEffect(() => {
    let active = true;
    if (!user) {
      setSavedRole(null);
      setRoleLoading(false);
      return;
    }
    window.genmb.kv
      .get(`cms:role:${user.id}`)
      .then((value) => {
        if (active) setSavedRole(value === "admin" || value === "student" ? value : null);
      })
      .catch(() => {
        if (active) setSavedRole(null);
      })
      .finally(() => {
        if (active) setRoleLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user?.id]);
  if (loading || roleLoading) return <FullPageLoading />;
  if (!user || savedRole !== role) return <Navigate to={`/${role}/login`} replace />;
  return <>{children}</>;
}

function FullPageLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-background">
      <div className="flex items-center gap-3 text-muted-foreground">
        <Loader2 className="animate-spin" size={22} /> Loading campus flow…
      </div>
    </main>
  );
}

function LandingPage() {
  usePageMeta(
    "College Event Crowd Management System",
    "Plan safer college events with digital seat booking, live capacity insights, and secure student access.",
  );
  const exploreState = { afterLogin: "/student/events" };
  return (
    <div className="min-h-screen bg-background">
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <Link to="/" className="flex items-center gap-3 text-primary-foreground">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-foreground/15">
              <Zap size={21} />
            </span>
            <span className="font-bold tracking-tight">CampusFlow</span>
          </Link>
          <nav
            className="hidden items-center gap-6 text-sm font-medium text-primary-foreground/85 md:flex"
            aria-label="Public navigation"
          >
            <a
              href="#how-it-works"
              className="transition hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              How it works
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/student/login">
              <Button
                variant="secondary"
                className="border-0 bg-primary-foreground/14 text-primary-foreground hover:bg-primary-foreground/24"
              >
                Student Login
              </Button>
            </Link>
            <Link to="/admin/login" className="hidden sm:block">
              <Button variant="secondary" className="border-0 bg-primary-foreground text-foreground">
                Admin Login
              </Button>
            </Link>
          </div>
        </div>
      </header>
      <main>
        <section className="hero-grid relative overflow-hidden px-5 pb-20 pt-36 text-primary-foreground lg:px-8 lg:pb-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em]">
                <ShieldCheck size={15} /> Safer campus experiences
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Every seat accounted for. Every event in flow.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-primary-foreground/80 sm:text-lg">
                CampusFlow brings event creation, digital seat allocation, student registration, and real-time crowd
                health into one polished command center.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/student/login" state={exploreState}>
                  <Button className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90">
                    Explore events <ExternalLink size={16} />
                  </Button>
                </Link>
                <Link to="/admin/login">
                  <Button
                    variant="secondary"
                    className="border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    Open admin workspace
                  </Button>
                </Link>
              </div>
              <p className="mt-4 text-sm font-medium text-primary-foreground/75">
                Sign in as a student to browse events and reserve a seat.
              </p>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="px-5 py-18 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader eyebrow="Designed for the whole campus" title="A clearer path from idea to entry" />
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                {
                  icon: Plus,
                  title: "Build an event",
                  text: "Create the experience, schedule the deadline, and shape the seating plan.",
                },
                {
                  icon: Ticket,
                  title: "Book with confidence",
                  text: "Students see real availability and reserve one verified seat in seconds.",
                },
                {
                  icon: MonitorUp,
                  title: "Monitor the room",
                  text: "Watch occupancy move in real time and spot capacity risks before they escalate.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-accent p-3 text-primary">
                    <item.icon size={23} />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t bg-card px-5 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>CampusFlow · Crowd Management System for College Events</span>
          <span>Built for safer, more welcoming campus events.</span>
        </div>
      </footer>
    </div>
  );
}

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Sandboxed previews can expose Clipboard API but reject writes; use the browser fallback below.
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Your browser did not allow copying. Select and copy the link shown below.");
}

function EventCard({ event, to, action }: { event: EventRecord; to: string; action?: string }) {
  const available = availableSeats(event);
  const percent = Math.round((occupiedSeats(event) / event.capacity) * 100);
  return (
    <Link
      to={to}
      className="group overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <img
          data-genmb-img={event.name}
          src={event.image}
          alt={`${event.name} campus event`}
          width="900"
          height="600"
          className="size-full object-cover transition duration-500 group-hover:scale-105"
          onError={(image) => {
            image.currentTarget.style.opacity = "0";
          }}
        />
        <span className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-xs font-bold text-foreground">
          {isRegistrationOpen(event) ? "Registration open" : "Registration closed"}
        </span>
      </div>
      <div className="p-5">
        <div className="flex gap-3 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={14} />
            {formatDate(event.date)}
          </span>
          <span>{formatTime(event.time)}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold">{event.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{event.description}</p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="font-medium">{event.venue}</span>
          <span className="font-semibold text-primary">{available} open seats</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-secondary" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-3 text-sm font-semibold text-primary">
          {action ?? "View event and seats"} <span aria-hidden>→</span>
        </p>
      </div>
    </Link>
  );
}

function EventSkeletons() {
  return (
    <>
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-xl border bg-card p-5 shadow-sm">
          <div className="aspect-[16/9] animate-pulse rounded-lg bg-muted" />
          <div className="mt-5 h-4 w-2/5 animate-pulse rounded bg-muted" />
          <div className="mt-3 h-6 w-4/5 animate-pulse rounded bg-muted" />
          <div className="mt-3 h-4 w-full animate-pulse rounded bg-muted" />
        </div>
      ))}
    </>
  );
}

function ErrorBlock({ message, retry }: { message: string; retry: () => Promise<void> }) {
  const [loading, setLoading] = useState(false);
  return (
    <div className="mt-8 flex flex-col items-start gap-4 rounded-xl border border-destructive/30 bg-card p-6">
      <div className="flex gap-3">
        <X className="mt-0.5 text-destructive" size={20} />
        <div>
          <h3 className="font-semibold">We couldn’t load this section</h3>
          <p className="mt-1 text-sm text-muted-foreground">{message}</p>
        </div>
      </div>
      <Button
        variant="secondary"
        loading={loading}
        onClick={async () => {
          setLoading(true);
          await retry();
          setLoading(false);
        }}
      >
        Try again
      </Button>
    </div>
  );
}

function AuthPage({ role }: { role: Role }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const [mode, setMode] = useState<"login" | "signup" | "verify" | "magic" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [rememberedAccounts, setRememberedAccounts] = useState<RememberedAccount[]>(readRememberedAccounts);
  const completedAuthRef = useRef(false);
  usePageMeta(
    `${role === "admin" ? "Admin" : "Student"} Login | CampusFlow`,
    `Secure ${role} access for CampusFlow college event management.`,
  );
  const emailError = touched && !/^\S+@\S+\.\S+$/.test(email) ? "Enter a valid college email address." : "";
  const confirmPasswordError =
    touched && confirmPassword && password !== confirmPassword ? "Passwords do not match." : "";
  const authenticateRole = async (nextUser: GenMBUser, provider?: AuthProvider) => {
    if (provider) setRememberedAccounts(rememberAccount(nextUser, provider));
    const requestedPath = (location.state as { afterLogin?: unknown } | null)?.afterLogin;
    const studentReturnPath = isStudentReturnPath(requestedPath) ? requestedPath : readStudentReturnPath();
    const destination =
      role === "student" && studentReturnPath
        ? studentReturnPath
        : role === "admin"
          ? "/admin/dashboard"
          : "/student/home";
    await window.genmb.kv.set(`cms:role:${nextUser.id}`, role);
    if (role === "student" && studentReturnPath) clearStudentReturnPath();
    showToast(
      "success",
      `Welcome${nextUser.name ? `, ${nextUser.name}` : ""}`,
      `${role === "admin" ? "Admin" : "Student"} workspace is ready.`,
    );
    navigate(destination, { replace: true });
  };
  useEffect(() => {
    let active = true;
    window.genmb.auth
      .ready()
      .then(async () => {
        const restoredUser = window.genmb.auth.getUser();
        if (!active || !restoredUser || completedAuthRef.current) return;
        completedAuthRef.current = true;
        setPending(true);
        setError("");
        try {
          await authenticateRole(restoredUser);
        } catch (caught) {
          if (active) {
            completedAuthRef.current = false;
            setError(caught instanceof Error ? caught.message : "Unable to finish sign-in.");
          }
        } finally {
          if (active) setPending(false);
        }
      })
      .catch((caught) => {
        if (active) setError(caught instanceof Error ? caught.message : "Unable to restore your sign-in session.");
      });
    return () => {
      active = false;
    };
  }, []);
  const handlePasswordLogin = async (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (!email || !password || emailError) return;
    setPending(true);
    setError("");
    try {
      const signedIn = await window.genmb.auth.signInWithPassword(email, password);
      if (!signedIn) {
        setError("Sign-in was cancelled. Please try again.");
        return;
      }
      await authenticateRole(signedIn, "password");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to sign in.");
    } finally {
      setPending(false);
    }
  };
  const handleGoogleLogin = async (loginHint?: string) => {
    setPending(true);
    setError("");
    try {
      const signedIn = await window.genmb.auth.signIn(loginHint ? { loginHint } : undefined);
      if (!signedIn) {
        setError("Google sign-in was cancelled. Please try again.");
        return;
      }
      await authenticateRole(signedIn, "google");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to continue with Google.");
    } finally {
      setPending(false);
    }
  };
  const handleRememberedAccount = (account: RememberedAccount) => {
    setError("");
    if (account.provider === "google") {
      void handleGoogleLogin(account.email);
      return;
    }
    setEmail(account.email);
    setPassword("");
    setTouched(false);
  };
  const handleMagic = async (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (emailError) return;
    setPending(true);
    setError("");
    try {
      await window.genmb.auth.sendMagicLink(email);
      showToast("info", "Check your email", "We sent a secure sign-in link to your inbox.");
      setMode("login");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to send your sign-in link.");
    } finally {
      setPending(false);
    }
  };
  const handleSignup = async (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (!name || !password || !confirmPassword || password !== confirmPassword || emailError) return;
    setPending(true);
    setError("");
    try {
      await window.genmb.auth.signUp(email, password, name);
      showToast("info", "Verify your email", "Enter the six-digit code sent to your inbox.");
      setMode("verify");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to start sign-up.");
    } finally {
      setPending(false);
    }
  };
  const handleVerify = async (event: FormEvent) => {
    event.preventDefault();
    if (code.length < 6) {
      setError("Enter the six-digit verification code.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const signedIn = await window.genmb.auth.verifySignUp(email, code);
      if (signedIn) await authenticateRole(signedIn);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to verify your code.");
    } finally {
      setPending(false);
    }
  };
  const handleReset = async (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (emailError) return;
    setPending(true);
    setError("");
    try {
      await window.genmb.auth.requestPasswordReset(email);
      showToast("info", "Check your email", "A password reset code has been sent if this account exists.");
      setMode("login");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to request a reset.");
    } finally {
      setPending(false);
    }
  };
  const roleLabel = role === "admin" ? "Admin" : "Student";
  return (
    <main className="mesh grid min-h-screen place-items-center px-5 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl lg:grid-cols-[.9fr_1.1fr]">
        <aside className="hidden bg-primary p-10 text-primary-foreground lg:flex lg:flex-col">
          <Link to="/" className="flex items-center gap-3 font-bold">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-foreground/15">
              <Zap size={21} />
            </span>
            CampusFlow
          </Link>
          <div className="my-auto">
            <p className="text-sm font-bold uppercase tracking-[.15em] text-primary-foreground/65">
              {roleLabel} access
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight">Make every campus moment count.</h1>
            <p className="mt-5 leading-7 text-primary-foreground/75">
              A secure workspace for coordinated event experiences, clear capacity, and confident arrivals.
            </p>
          </div>
          <p className="text-sm text-primary-foreground/65">One account. One role at a time. Always in control.</p>
        </aside>
        <section className="p-6 sm:p-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span aria-hidden>←</span> Back to home
          </Link>
          <div className="mt-8">
            <p className="text-sm font-bold uppercase tracking-[.14em] text-primary">CampusFlow {roleLabel}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              {mode === "signup"
                ? `Create your ${roleLabel.toLowerCase()} account`
                : mode === "verify"
                  ? "Confirm your email"
                  : mode === "magic"
                    ? "Email sign-in link"
                    : mode === "reset"
                      ? "Reset your password"
                      : `Welcome back, ${roleLabel.toLowerCase()}`}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {mode === "verify" ? `Enter the code we sent to ${email}.` : "Use your college account to continue."}
            </p>
          </div>
          {mode === "login" && (
            <div className="mt-5 rounded-xl border bg-accent p-4 text-sm">
              <p className="font-semibold text-primary">Password access</p>
              <p className="mt-1 leading-6 text-muted-foreground">
                {roleLabel} accounts use the individual password chosen during account setup. There is no shared default
                password for admins or students.
              </p>
              <p className="mt-2 leading-6 text-muted-foreground">
                New here? Select <strong className="font-semibold text-foreground">Create account</strong>. Already
                registered but cannot remember your password? Select{" "}
                <strong className="font-semibold text-foreground">Forgot password?</strong>
              </p>
            </div>
          )}
          {error && (
            <div
              className="mt-5 rounded-lg border border-destructive/30 bg-card p-3 text-sm text-destructive"
              role="alert"
            >
              {error}
            </div>
          )}
          {mode === "login" && rememberedAccounts.length > 0 && (
            <div className="mt-6 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Use an account</p>
              <div className="grid gap-2">
                {rememberedAccounts.map((account) => (
                  <button
                    key={account.id}
                    type="button"
                    disabled={pending}
                    onClick={() => handleRememberedAccount(account)}
                    className="flex w-full items-center gap-3 rounded-lg border bg-card px-3 py-2.5 text-left transition hover:border-primary hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  >
                    {account.picture ? (
                      <img src={account.picture} alt="" className="size-9 rounded-full object-cover" />
                    ) : (
                      <span className="grid size-9 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {initials(account.name || account.email)}
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground">
                        {account.name || account.email}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">{account.email}</span>
                    </span>
                    <span className="text-xs font-semibold text-primary">
                      {account.provider === "google" ? "Google" : "Use"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {mode === "login" && (
            <form className="mt-8 space-y-4" onSubmit={handlePasswordLogin}>
              <Field label="College email / username" id="login-email" error={emailError}>
                <Input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="you@college.edu"
                  invalid={Boolean(emailError)}
                  autoComplete="email"
                />
              </Field>
              <Field label="Password" id="login-password">
                <Input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
              </Field>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setMode("reset");
                  }}
                  className="text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Forgot password?
                </button>
              </div>
              <Button type="submit" className="w-full" loading={pending}>
                Sign in as {roleLabel}
              </Button>
              <div className="relative py-1 text-center text-xs text-muted-foreground before:absolute before:left-0 before:top-1/2 before:h-px before:w-[42%] before:bg-border after:absolute after:right-0 after:top-1/2 after:h-px after:w-[42%] after:bg-border">
                <span className="relative bg-card px-2">or</span>
              </div>
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                loading={pending}
                onClick={() => handleGoogleLogin()}
              >
                <span className="grid size-5 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  G
                </span>
                Continue with Google
              </Button>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 pt-1 text-sm">
                <button
                  type="button"
                  className="font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => {
                    setError("");
                    setMode("magic");
                  }}
                >
                  Send magic link
                </button>
                <button
                  type="button"
                  className="font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => {
                    setError("");
                    setMode("signup");
                  }}
                >
                  Create account
                </button>
              </div>
            </form>
          )}
          {mode === "signup" && (
            <form className="mt-8 space-y-4" onSubmit={handleSignup}>
              <Field label="Full name" id="signup-name" error={touched && !name ? "Enter your name." : ""}>
                <Input
                  id="signup-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="Alex Rivera"
                  invalid={touched && !name}
                />
              </Field>
              <Field label="College email" id="signup-email" error={emailError}>
                <Input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="you@college.edu"
                  invalid={Boolean(emailError)}
                />
              </Field>
              <Field label="Create password" id="signup-password">
                <Input
                  id="signup-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="Create a password"
                  autoComplete="new-password"
                />
              </Field>
              <Field label="Confirm password" id="signup-confirm-password" error={confirmPasswordError}>
                <Input
                  id="signup-confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  invalid={Boolean(confirmPasswordError)}
                />
              </Field>
              <Button type="submit" className="w-full" loading={pending}>
                Continue to verification
              </Button>
              <button
                type="button"
                onClick={() => setMode("login")}
                className="w-full text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Already have an account? Sign in
              </button>
            </form>
          )}
          {mode === "verify" && (
            <form className="mt-8 space-y-4" onSubmit={handleVerify}>
              <Field label="Six-digit code" id="verification-code" error={error}>
                <Input
                  id="verification-code"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(event) => setCode(event.target.value.replace(/[^0-9]/g, ""))}
                  placeholder="123456"
                />
              </Field>
              <Button type="submit" className="w-full" loading={pending}>
                Verify and continue
              </Button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="w-full text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Back to sign up
              </button>
            </form>
          )}
          {(mode === "magic" || mode === "reset") && (
            <form className="mt-8 space-y-4" onSubmit={mode === "magic" ? handleMagic : handleReset}>
              <Field label="College email" id="recovery-email" error={emailError}>
                <Input
                  id="recovery-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="you@college.edu"
                  invalid={Boolean(emailError)}
                />
              </Field>
              <Button type="submit" className="w-full" loading={pending}>
                {mode === "magic" ? "Send secure sign-in link" : "Send reset code"}
              </Button>
              <button
                type="button"
                onClick={() => setMode("login")}
                className="w-full text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Back to sign in
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}

function AppShell({ role, user, children }: { role: Role; user: GenMBUser; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const studentLinks = [
    { to: "/student/home", label: "Home", icon: LayoutDashboard },
    { to: "/student/events", label: "Events", icon: CalendarDays },
    { to: "/student/bookings", label: "My Bookings", icon: Ticket },
    { to: "/student/notifications", label: "Notifications", icon: Bell },
  ];
  const adminLinks = [
    { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/events", label: "Events", icon: CalendarDays },
    { to: "/admin/create-event", label: "Create Event", icon: Plus },
    { to: "/admin/seat-allocation", label: "Seat Allocation", icon: ClipboardCheck },
    { to: "/admin/participants", label: "Participants", icon: Users },
    { to: "/admin/crowd-monitoring", label: "Crowd Monitoring", icon: MonitorUp },
    { to: "/admin/reports", label: "Reports", icon: FileBarChart },
  ];
  const links = role === "student" ? studentLinks : adminLinks;
  const logout = async () => {
    try {
      await window.genmb.auth.signOut();
      showToast("success", "Signed out", "Your session has been securely closed.");
      navigate("/");
    } catch (error) {
      showToast("error", "Sign out failed", error instanceof Error ? error.message : "Please try again.");
    }
  };
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-3 px-4 lg:px-6">
          <button
            onClick={() => setOpen((value) => !value)}
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
            aria-label="Toggle navigation"
          >
            <Menu size={21} />
          </button>
          <Link
            to={role === "student" ? "/student/home" : "/admin/dashboard"}
            className="flex items-center gap-2 font-bold tracking-tight"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Zap size={17} />
            </span>
            CampusFlow
          </Link>
          <span className="hidden rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-primary sm:inline">
            {role === "admin" ? "Admin workspace" : "Student portal"}
          </span>
          <div className="ml-auto flex items-center gap-1">
            <Link
              to={role === "student" ? "/student/notifications" : "/admin/crowd-monitoring"}
              className="relative rounded-lg p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Open notifications"
            >
              <Bell size={19} />
              {role === "student" && <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-primary" />}
            </Link>
            <div className="relative">
              <button
                onClick={() => setMenuOpen((value) => !value)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Open profile menu"
                className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Avatar user={user} />
                <span className="hidden max-w-32 text-left sm:block">
                  <span className="block truncate text-sm font-semibold text-foreground">
                    {user.name || (role === "admin" ? "Administrator" : "Student profile")}
                  </span>
                  <span className="block text-xs text-muted-foreground">Profile</span>
                </span>
                <ChevronDown size={15} className="text-muted-foreground" />
              </button>
              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Profile menu"
                  className="animate-in absolute right-0 mt-2 w-56 rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-md"
                >
                  <p className="px-3 py-2 text-xs font-semibold text-muted-foreground">{user.email}</p>
                  {role === "student" ? (
                    <>
                      <MenuLink
                        to="/student/profile"
                        label="My Profile"
                        icon={UserRound}
                        close={() => setMenuOpen(false)}
                      />
                      <MenuLink
                        to="/student/bookings"
                        label="My Registered Events"
                        icon={BookOpenCheck}
                        close={() => setMenuOpen(false)}
                      />
                      <MenuLink
                        to="/student/bookings"
                        label="My Bookings"
                        icon={Ticket}
                        close={() => setMenuOpen(false)}
                      />
                      <MenuLink
                        to="/student/notifications"
                        label="Notifications"
                        icon={Bell}
                        close={() => setMenuOpen(false)}
                      />
                      <MenuLink
                        to="/student/profile"
                        label="Settings"
                        icon={Settings}
                        close={() => setMenuOpen(false)}
                      />
                    </>
                  ) : (
                    <MenuLink
                      to="/admin/profile"
                      label="Admin Profile"
                      icon={UserRound}
                      close={() => setMenuOpen(false)}
                    />
                  )}
                  <div className="my-1 border-t" />
                  <button
                    role="menuitem"
                    onClick={logout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-destructive transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto flex max-w-[90rem]">
        <aside
          className={cn(
            "fixed inset-y-16 left-0 z-30 w-64 border-r bg-card p-3 transition-transform lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0",
            open ? "translate-x-0 shadow-xl" : "-translate-x-full",
          )}
        >
          <nav className="space-y-1" aria-label={`${role} navigation`}>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive ? "bg-accent text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )
                }
              >
                <link.icon size={18} />
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6 rounded-xl bg-accent p-4">
            <p className="text-sm font-bold">Need a quick view?</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Live capacity stays synced as bookings are confirmed.
            </p>
            <Link
              to={role === "admin" ? "/admin/crowd-monitoring" : "/student/events"}
              className="mt-3 inline-flex text-xs font-bold text-primary hover:underline"
            >
              Open live status →
            </Link>
          </div>
        </aside>
        {open && (
          <button
            aria-label="Close navigation"
            className="fixed inset-0 z-20 bg-foreground/20 lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

function MenuLink({
  to,
  label,
  icon: Icon,
  close,
}: {
  to: string;
  label: string;
  icon: typeof UserRound;
  close: () => void;
}) {
  return (
    <Link
      role="menuitem"
      to={to}
      onClick={close}
      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon size={16} />
      {label}
    </Link>
  );
}
function Avatar({ user }: { user: GenMBUser }) {
  return user.picture ? (
    <img
      src={user.picture}
      alt={`${user.name || "User"} profile`}
      width="28"
      height="28"
      className="size-7 rounded-full bg-muted object-cover"
      onError={(image) => {
        image.currentTarget.style.display = "none";
      }}
    />
  ) : (
    <span className="grid size-7 place-items-center rounded-full bg-accent text-xs font-bold text-primary">
      {initials(user.name || user.email)}
    </span>
  );
}

function StudentArea(context: AppContextValue) {
  if (!context.user) return null;
  return (
    <AppShell role="student" user={context.user}>
      <Routes>
        <Route path="home" element={<StudentHome {...context} />} />
        <Route path="events" element={<StudentEvents {...context} />} />
        <Route path="bookings" element={<MyBookings {...context} />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="profile" element={<StudentProfilePage {...context} />} />
        <Route path="event/:eventId" element={<StudentEventPage {...context} />} />
        <Route path="*" element={<Navigate to="home" replace />} />
      </Routes>
    </AppShell>
  );
}

function StudentHome({ user, events, eventsLoading }: AppContextValue) {
  usePageMeta("Student Dashboard | CampusFlow", "Browse upcoming college events and manage your seat bookings.");
  const featured = events.slice(0, 3);
  return (
    <div className="mx-auto max-w-7xl">
      <div className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[.14em] text-primary-foreground/65">Student dashboard</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Good to see you, {user?.name?.split(" ")[0] || "student"}.
        </h1>
        <p className="mt-3 max-w-2xl text-primary-foreground/75">
          Find a campus experience that sparks something — your next seat is just a few taps away.
        </p>
        <Link to="/student/events" className="mt-5 inline-flex">
          <Button variant="secondary" className="border-0 bg-primary-foreground text-foreground">
            Browse all events <CalendarDays size={16} />
          </Button>
        </Link>
      </div>
      <section className="mt-8">
        <SectionHeader
          eyebrow="Plan your week"
          title="Upcoming events"
          description="Seats update in real time, so you can book with confidence."
          action={
            <Link to="/student/events">
              <Button variant="secondary">View events</Button>
            </Link>
          }
        />
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {eventsLoading ? (
            <EventSkeletons />
          ) : (
            featured.map((event) => <EventCard key={event.id} event={event} to={`/student/event/${event.id}`} />)
          )}
        </div>
      </section>
    </div>
  );
}

function StudentEvents({ events, eventsLoading }: AppContextValue) {
  usePageMeta("College Events | CampusFlow", "Search upcoming campus events and reserve an available seat.");
  const [query, setQuery] = useState("");
  const [venue, setVenue] = useState("all");
  const filtered = events.filter(
    (event) =>
      `${event.name} ${event.description} ${event.venue}`.toLowerCase().includes(query.toLowerCase()) &&
      (venue === "all" || event.venue === venue),
  );
  const venues = Array.from(new Set(events.map((event) => event.venue)));
  return (
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Student events"
        title="Find your next campus experience"
        description="Search an event, see the remaining seats, then choose your place in the room."
      />
      <div className="mt-8 flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm md:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <Input
            aria-label="Search events"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-10"
            placeholder="Search event, topic, or venue"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={17} className="text-muted-foreground" />
          <label htmlFor="venue-filter" className="sr-only">
            Filter by venue
          </label>
          <select
            id="venue-filter"
            value={venue}
            onChange={(event) => setVenue(event.target.value)}
            className="h-10 rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All venues</option>
            {venues.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
      {eventsLoading ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <EventSkeletons />
        </div>
      ) : filtered.length ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} to={`/student/event/${event.id}`} />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState
            icon={<Search size={24} />}
            title="No events match your search"
            description="Try a different phrase or remove your venue filter to see all upcoming events."
            action={
              <Button
                onClick={() => {
                  setQuery("");
                  setVenue("all");
                }}
              >
                Clear filters
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
}

function StudentEventPage(context: AppContextValue) {
  const { eventId } = useParams();
  const event = context.events.find((item) => item.id === eventId);
  if (context.eventsLoading) return <FullPageLoading />;
  if (!event)
    return (
      <div className="mx-auto max-w-4xl">
        <EmptyState
          icon={<CalendarDays size={24} />}
          title="Event not found"
          description="This event may have been removed or the link is no longer valid."
          action={
            <Link to="/student/events">
              <Button>Browse events</Button>
            </Link>
          }
        />
      </div>
    );
  return <EventDetails event={event} {...context} />;
}

function PublicEventPage(context: AppContextValue) {
  const { eventId } = useParams();
  const event = context.events.find((item) => item.id === eventId);
  usePageMeta(
    event ? `${event.name} | CampusFlow` : "Event link | CampusFlow",
    "View event details and reserve an available campus event seat.",
  );
  if (context.eventsLoading) return <FullPageLoading />;
  if (!event)
    return (
      <main className="grid min-h-screen place-items-center px-5">
        <div className="w-full max-w-xl">
          <EmptyState
            icon={<CalendarDays size={24} />}
            title="Event not found"
            description="This shared event link is no longer available."
            action={
              <Link to="/">
                <Button>Back to CampusFlow</Button>
              </Link>
            }
          />
        </div>
      </main>
    );
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-2 font-bold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Zap size={17} />
            </span>
            CampusFlow
          </Link>
          {context.user ? (
            <Link to="/student/home">
              <Button variant="secondary">Student dashboard</Button>
            </Link>
          ) : (
            <Link
              to="/student/login"
              state={studentLoginState(event.id)}
              onClick={() => saveStudentReturnPath(`/event/${event.id}`)}
            >
              <Button>Student Login</Button>
            </Link>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8">
        <EventDetails event={event} {...context} publicMode />
      </main>
    </div>
  );
}

function EventDetails({
  event,
  user,
  refreshEvents,
  profile,
  publicMode,
}: AppContextValue & { event: EventRecord; publicMode?: boolean }) {
  usePageMeta(`${event.name} | CampusFlow`, `View ${event.name} details, capacity, and available seats.`);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [booking, setBooking] = useState<BookingRecord | null>(null);
  const [pending, setPending] = useState(false);
  const [bookingName, setBookingName] = useState("");
  const [bookingDepartment, setBookingDepartment] = useState("");
  const available = availableSeats(event);
  const registered = event.seats.some((seat) => seat.bookedBy === user?.id);
  const seatBoxes = useMemo(() => eventSeatBoxes(event), [event]);
  const canBook = Boolean(user && isRegistrationOpen(event) && available > 0 && !registered);
  const confirmBooking = async () => {
    if (!user || !selectedSeat) return;
    if (publicMode && (!bookingName.trim() || !bookingDepartment.trim())) {
      showToast("error", "Name and department required", "Enter your name and department before confirming your seat.");
      return;
    }
    const bookingProfile = {
      ...(profile ?? {
        name: user.name || "Campus Student",
        username: user.email.split("@")[0],
        email: user.email,
        department: "General Studies",
        year: "1st Year",
        picture: user.picture,
      }),
      name: publicMode ? bookingName.trim() : profile?.name || user.name || "Campus Student",
      department: publicMode ? bookingDepartment.trim() : profile?.department || "General Studies",
    };
    setPending(true);
    try {
      const seat = event.seats.find((item) => item.id === selectedSeat);
      if (!seat || seat.status !== "available")
        throw new Error("This seat was just taken. Please choose another seat.");
      if (event.seats.some((item) => item.bookedBy === user.id))
        throw new Error("You already have a booking for this event.");
      if (!isRegistrationOpen(event)) throw new Error("Registration has closed for this event.");
      const bookingId = `CMS-${event.id.slice(0, 4).toUpperCase()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
      const bookedEvent: EventRecord = {
        ...event,
        seats: event.seats.map((item) =>
          item.id === selectedSeat
            ? { ...item, status: "booked", bookedBy: user.id, bookedByName: bookingProfile.name, bookingId }
            : item,
        ),
      };
      const nextBooking: BookingRecord = {
        id: bookingId,
        eventId: event.id,
        eventName: event.name,
        eventDate: event.date,
        venue: event.venue,
        seatId: selectedSeat,
        studentId: user.id,
        studentName: bookingProfile.name,
        studentEmail: bookingProfile.email,
        status: "Confirmed",
        bookedAt: new Date().toISOString(),
      };
      await saveEvent(bookedEvent);
      try {
        await window.genmb.kv.set(`cms:booking:${user.id}:${event.id}`, nextBooking);
      } catch (error) {
        await saveEvent(event);
        throw error;
      }
      try {
        await window.genmb.realtime.publish("cms:events", { type: "booking-confirmed", eventId: event.id, bookingId });
      } catch (syncError) {
        showToast(
          "info",
          "Booking saved",
          `Live refresh was delayed: ${syncError instanceof Error ? syncError.message : "please refresh the monitoring page."}`,
        );
      }
      await refreshEvents();
      setBooking(nextBooking);
      setSelectedSeat(null);
      showToast("success", "Seat confirmed", `${event.name} · ${nextBooking.seatId}`);
    } catch (error) {
      showToast("error", "Booking not completed", error instanceof Error ? error.message : "Please try again.");
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="mx-auto max-w-7xl">
      <Link
        to={publicMode ? "/" : "/student/events"}
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span aria-hidden>←</span>
        {publicMode ? "Back to CampusFlow" : "All events"}
      </Link>
      <div className="mt-5 grid gap-8 lg:grid-cols-[1.06fr_.94fr]">
        <div>
          <div className="aspect-[16/8] overflow-hidden rounded-2xl bg-muted">
            <img
              data-genmb-img={event.name}
              src={event.image}
              alt={`${event.name} event`}
              width="900"
              height="600"
              className="size-full object-cover"
              onError={(image) => {
                image.currentTarget.style.opacity = "0";
              }}
            />
          </div>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-primary">{event.organizer}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{event.name}</h1>
            <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">{event.description}</p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Date", value: formatDate(event.date) },
              { label: "Time", value: formatTime(event.time) },
              { label: "Venue", value: event.venue },
              { label: "Capacity", value: String(event.capacity) },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-xs font-semibold text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-sm font-bold">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold">Choose your seat</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Seat selection is held until you confirm your booking.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-medium">
                <SeatLegend className="bg-secondary" label="Available" />
                <SeatLegend className="bg-destructive" label="Booked" />
                <SeatLegend className="bg-primary" label="Selected" />
                <SeatLegend className="bg-muted" label="Blocked" />
              </div>
            </div>
            <div className="mt-5 space-y-5">
              {seatBoxes.map((box) => (
                <div key={box.id} className="overflow-x-auto rounded-lg border bg-background p-4">
                  <div className="min-w-[32rem] max-w-xl">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-bold">{box.name}</h3>
                      <span className="text-xs text-muted-foreground">
                        {box.rows} rows · {box.seatsPerRow} seats per row
                      </span>
                    </div>
                    <div className="mb-5 rounded-md bg-foreground px-4 py-2 text-center text-xs font-bold tracking-[.18em] text-background">
                      STAGE / FRONT
                    </div>
                    <div className="space-y-2">
                      {Array.from({ length: box.rows }, (_, index) => String.fromCharCode(65 + index)).map((row) => (
                        <div key={row} className="flex items-center gap-2">
                          <span className="w-5 text-xs font-bold text-muted-foreground">{row}</span>
                          <div
                            className="grid flex-1 gap-1.5"
                            style={{ gridTemplateColumns: `repeat(${box.seatsPerRow}, minmax(0, 1fr))` }}
                          >
                            {event.seats
                              .filter(
                                (seat) =>
                                  (seat.boxId ? seat.boxId === box.id : box.id === "main") &&
                                  seat.id.split("-").pop()?.startsWith(row),
                              )
                              .map((seat) => (
                                <SeatButton
                                  key={seat.id}
                                  seat={seat}
                                  selected={selectedSeat === seat.id}
                                  disabled={!canBook || seat.status !== "available"}
                                  onClick={() => setSelectedSeat(seat.id)}
                                />
                              ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {publicMode && user && (
              <div className="mt-5 grid gap-3 rounded-lg border bg-background p-4 sm:grid-cols-2">
                <Field label="Your name" id="public-booking-name">
                  <Input
                    id="public-booking-name"
                    value={bookingName}
                    onChange={(input) => setBookingName(input.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                  />
                </Field>
                <Field label="Department" id="public-booking-department">
                  <Input
                    id="public-booking-department"
                    value={bookingDepartment}
                    onChange={(input) => setBookingDepartment(input.target.value)}
                    placeholder="e.g. Computer Science"
                  />
                </Field>
                <p className="text-sm text-muted-foreground sm:col-span-2">
                  Enter these details to reserve your selected seat from this event link.
                </p>
              </div>
            )}
            <div className="mt-5 flex flex-col gap-3 rounded-lg bg-accent p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{available} seats available</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Registration deadline: {formatDate(event.registrationDeadline)}
                </p>
              </div>
              {publicMode && !user ? (
                <Link
                  to="/student/login"
                  state={studentLoginState(event.id)}
                  onClick={() => saveStudentReturnPath(`/event/${event.id}`)}
                >
                  <Button>Log in to book a seat</Button>
                </Link>
              ) : (
                <Button onClick={confirmBooking} loading={pending} disabled={!canBook || !selectedSeat}>
                  {registered
                    ? "Already registered"
                    : !isRegistrationOpen(event)
                      ? "Registration closed"
                      : available === 0
                        ? "Venue full"
                        : selectedSeat
                          ? `Confirm ${selectedSeat}`
                          : "Select a seat"}
                </Button>
              )}
            </div>
            {registered && (
              <p className="mt-3 text-sm font-semibold text-primary">
                You are already registered for this event. View your QR ticket in My Bookings.
              </p>
            )}
          </div>
        </div>
        <aside className="h-fit rounded-2xl border bg-card p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[.15em] text-primary">Capacity status</p>
          <p className="mt-2 text-4xl font-bold">
            {available}
            <span className="text-lg font-medium text-muted-foreground"> / {event.capacity}</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">seats currently available</p>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-secondary"
              style={{ width: `${Math.round((occupiedSeats(event) / event.capacity) * 100)}%` }}
            />
          </div>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Organizer</dt>
              <dd className="text-right font-semibold">{event.organizer}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Registration closes</dt>
              <dd className="text-right font-semibold">{formatDate(event.registrationDeadline)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Crowd level</dt>
              <dd className="text-right font-semibold text-primary">
                {occupiedSeats(event) / event.capacity >= 1
                  ? "Full"
                  : occupiedSeats(event) / event.capacity >= 0.8
                    ? "Near capacity"
                    : "Safe"}
              </dd>
            </div>
          </dl>
          <Button
            variant="secondary"
            className="mt-6 w-full"
            onClick={() => {
              if (publicMode) {
                saveStudentReturnPath(`/event/${event.id}`);
                navigate("/student/login", { state: studentLoginState(event.id) });
              } else navigate("/student/events");
            }}
          >
            {publicMode ? "Sign in to reserve" : "Browse more events"}
          </Button>
        </aside>
      </div>
      {booking && <BookingConfirmation booking={booking} onClose={() => setBooking(null)} />}
    </div>
  );
}

function SeatLegend({ className, label }: { className: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("size-2.5 rounded-full", className)} />
      {label}
    </span>
  );
}
function SeatButton({
  seat,
  selected,
  disabled,
  onClick,
}: {
  seat: Seat;
  selected: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  const color = selected
    ? "bg-primary text-primary-foreground ring-2 ring-ring ring-offset-2"
    : seat.status === "available"
      ? "bg-secondary text-secondary-foreground hover:-translate-y-0.5 hover:shadow-sm"
      : seat.status === "booked"
        ? "bg-destructive text-destructive-foreground"
        : "bg-muted text-muted-foreground";
  return (
    <button
      disabled={disabled}
      aria-label={`${seat.id}, ${selected ? "selected" : seat.status}`}
      onClick={onClick}
      className={cn(
        "aspect-square rounded text-[10px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-85",
        color,
      )}
    >
      {seat.id.split("-").pop()?.slice(1)}
    </button>
  );
}

function BookingConfirmation({ booking, onClose }: { booking: BookingRecord; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const keyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", keyDown);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", keyDown);
      document.body.style.overflow = oldOverflow;
      previousFocus.current?.focus();
    };
  }, [onClose]);
  const qrValue = JSON.stringify({
    student: booking.studentName,
    event: booking.eventName,
    bookingId: booking.id,
    seat: booking.seatId,
  });
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-foreground/45 p-4 sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-confirmation-title"
        className="animate-in relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border bg-card p-6 text-card-foreground shadow-xl"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close booking confirmation"
          className="absolute right-4 top-4 rounded-lg p-2 text-muted-foreground transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X size={19} />
        </button>
        <div className="grid size-12 place-items-center rounded-full bg-accent text-primary">
          <Check size={25} />
        </div>
        <h2 id="booking-confirmation-title" className="mt-4 text-2xl font-bold">
          Booking confirmed
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Your seat is reserved. Show this QR ticket to the event team at the entrance.
        </p>
        <div className="mt-5 rounded-xl bg-accent p-4">
          <p className="font-bold">{booking.eventName}</p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">Seat</p>
              <p className="font-semibold">{booking.seatId}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Status</p>
              <p className="font-semibold text-primary">{booking.status}</p>
            </div>
            <div className="col-span-2">
              <p className="text-muted-foreground">Booking ID</p>
              <p className="font-mono text-xs font-semibold">{booking.id}</p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex justify-center rounded-xl border bg-card p-4">
          <QRCodeSVG value={qrValue} size={156} level="M" includeMargin />
        </div>
        <Button className="mt-5 w-full" onClick={onClose}>
          Done
        </Button>
      </section>
    </div>
  );
}

function MyBookings({ user }: AppContextValue) {
  usePageMeta("My Bookings | CampusFlow", "View confirmed campus event seats and QR admission tickets.");
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<BookingRecord | null>(null);
  const load = async () => {
    if (!user) return;
    setLoading(true);
    setError("");
    try {
      setBookings(await loadBookings(user.id));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to load your bookings.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, [user?.id]);
  return (
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Student bookings"
        title="Your registered events"
        description="Everything you need for arrival — seat details, confirmation, and a scannable ticket."
      />
      {loading ? (
        <div className="mt-8 space-y-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="h-24 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      ) : error ? (
        <ErrorBlock message={error} retry={load} />
      ) : bookings.length ? (
        <div className="mt-8 overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-muted text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Event</th>
                  <th className="px-4 py-3">Date &amp; venue</th>
                  <th className="px-4 py-3 text-right">Seat</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">
                    <span className="sr-only">Ticket</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-t transition hover:bg-muted/50">
                    <td className="px-4 py-3 font-semibold">
                      {booking.eventName}
                      <p className="mt-1 font-mono text-xs text-muted-foreground">{booking.id}</p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(booking.eventDate)}
                      <p className="mt-1">{booking.venue}</p>
                    </td>
                    <td className="px-4 py-3 text-right font-bold">{booking.seatId}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-primary">
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="secondary" className="min-h-8 px-3 py-1.5" onClick={() => setSelected(booking)}>
                        <QrCode size={15} />
                        Ticket
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState
            icon={<Ticket size={24} />}
            title="Your booking list is ready"
            description="You have not registered for an event yet. Explore upcoming events to reserve your first seat."
            action={
              <Link to="/student/events">
                <Button>Explore events</Button>
              </Link>
            }
          />
        </div>
      )}
      {selected && <BookingConfirmation booking={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function NotificationsPage() {
  usePageMeta("Notifications | CampusFlow", "View CampusFlow event and booking notifications.");
  const notifications = [
    {
      title: "Your seat bookings are live",
      description: "Confirmed booking tickets include a QR code for quick check-in.",
      time: "Just now",
    },
    {
      title: "Capacity updates are automatic",
      description: "Event availability changes as soon as a booking is confirmed.",
      time: "Today",
    },
  ];
  return (
    <div className="mx-auto max-w-4xl">
      <SectionHeader
        eyebrow="Student notifications"
        title="Stay in the loop"
        description="Important updates from your bookings and the campus event team."
      />
      <div className="mt-8 divide-y overflow-hidden rounded-xl border bg-card shadow-sm">
        {notifications.map((note) => (
          <article key={note.title} className="flex gap-4 p-5 transition hover:bg-muted/50">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-primary">
              <Bell size={18} />
            </span>
            <div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-semibold">{note.title}</h2>
                <time className="text-xs text-muted-foreground">{note.time}</time>
              </div>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{note.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function StudentProfilePage({ user, profile, refreshProfile }: AppContextValue) {
  usePageMeta("My Profile | CampusFlow", "Update your student profile and account details.");
  const { showToast } = useToast();
  const [form, setForm] = useState<StudentProfile | null>(profile);
  const [pending, setPending] = useState(false);
  useEffect(() => setForm(profile), [profile]);
  if (!user || !form) return <FullPageLoading />;
  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.department.trim()) {
      showToast("error", "Name and department required", "Add your name and department before saving your profile.");
      return;
    }
    setPending(true);
    try {
      await saveProfile(user.id, form);
      await refreshProfile();
      showToast("success", "Profile updated", "Your student details have been saved.");
    } catch (error) {
      showToast("error", "Profile not saved", error instanceof Error ? error.message : "Please try again.");
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="mx-auto max-w-4xl">
      <SectionHeader
        eyebrow="Student account"
        title="My profile"
        description="Keep your event registration details up to date."
      />
      <form onSubmit={save} className="mt-8 rounded-xl border bg-card p-5 shadow-sm sm:p-8">
        <div className="mb-8 flex items-center gap-4">
          <div className="grid size-16 place-items-center rounded-full bg-accent text-xl font-bold text-primary">
            {initials(form.name)}
          </div>
          <div>
            <p className="font-bold">{form.name}</p>
            <p className="text-sm text-muted-foreground">{form.email}</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="profile-name" label="Name">
            <Input
              id="profile-name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </Field>
          <Field id="profile-username" label="Username">
            <Input
              id="profile-username"
              value={form.username}
              onChange={(event) => setForm({ ...form, username: event.target.value })}
            />
          </Field>
          <Field id="profile-email" label="Email">
            <Input
              id="profile-email"
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </Field>
          <Field id="profile-department" label="Department">
            <Input
              id="profile-department"
              value={form.department}
              onChange={(event) => setForm({ ...form, department: event.target.value })}
            />
          </Field>
          <Field id="profile-year" label="Year">
            <Input
              id="profile-year"
              value={form.year}
              onChange={(event) => setForm({ ...form, year: event.target.value })}
            />
          </Field>
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Registered for an event? Your seat and QR ticket are always available in My Bookings.
          </p>
          <Link to="/student/bookings">
            <Button type="button" variant="secondary">
              My registered events
            </Button>
          </Link>
          <Button type="submit" loading={pending}>
            Save profile
          </Button>
        </div>
      </form>
    </div>
  );
}

function AdminArea(context: AppContextValue) {
  if (!context.user) return null;
  return (
    <AppShell role="admin" user={context.user}>
      <Routes>
        <Route path="dashboard" element={<AdminDashboard {...context} />} />
        <Route path="events" element={<AdminEvents {...context} />} />
        <Route path="create-event" element={<CreateEvent {...context} />} />
        <Route path="seat-allocation" element={<SeatAllocation {...context} />} />
        <Route path="participants" element={<Participants {...context} />} />
        <Route path="crowd-monitoring" element={<CrowdMonitoring {...context} />} />
        <Route path="reports" element={<Reports {...context} />} />
        <Route path="profile" element={<AdminProfile user={context.user} />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </AppShell>
  );
}

function AdminDashboard({ events, eventsLoading }: AppContextValue) {
  usePageMeta("Admin Dashboard | CampusFlow", "Review college event registrations, capacity, and live crowd health.");
  const totals = useMemo(
    () => ({
      capacity: events.reduce((sum, event) => sum + event.capacity, 0),
      occupied: events.reduce((sum, event) => sum + occupiedSeats(event), 0),
      available: events.reduce((sum, event) => sum + availableSeats(event), 0),
    }),
    [events],
  );
  const cards = [
    { label: "Total events", value: events.length, icon: CalendarDays },
    {
      label: "Total students",
      value: new Set(events.flatMap((event) => event.seats.map((seat) => seat.bookedBy).filter(Boolean))).size,
      icon: Users,
    },
    { label: "Total registrations", value: totals.occupied, icon: Ticket },
    { label: "Total seats", value: totals.capacity, icon: ClipboardCheck },
    { label: "Available seats", value: totals.available, icon: Check },
    { label: "Occupied seats", value: totals.occupied, icon: Users },
    { label: "Current crowd", value: totals.occupied, icon: MonitorUp },
  ];
  return (
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Admin dashboard"
        title="Campus crowd at a glance"
        description="Monitor registrations, operational capacity, and event health from one workspace."
        action={
          <Link to="/admin/create-event">
            <Button>
              <Plus size={16} />
              Create event
            </Button>
          </Link>
        }
      />
      {eventsLoading ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-32 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map((card) => (
              <article
                key={card.label}
                className="rounded-xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                    <p className="mt-2 text-3xl font-bold">{card.value}</p>
                  </div>
                  <span className="rounded-xl bg-accent p-2.5 text-primary">
                    <card.icon size={20} />
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-6 xl:grid-cols-2">
            <ChartCard title="Registrations by event" events={events} metric="registrations" />
            <ChartCard title="Seat occupancy" events={events} metric="occupancy" />
          </div>
        </>
      )}
    </div>
  );
}

function ChartCard({
  title,
  events,
  metric,
}: {
  title: string;
  events: EventRecord[];
  metric: "registrations" | "occupancy";
}) {
  const max = Math.max(
    ...events.map((event) => (metric === "registrations" ? occupiedSeats(event) : event.capacity)),
    1,
  );
  return (
    <section className="rounded-xl border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">{title}</h2>
        <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-primary">Live</span>
      </div>
      <div className="mt-8 space-y-5">
        {events.map((event) => {
          const value =
            metric === "registrations"
              ? occupiedSeats(event)
              : Math.round((occupiedSeats(event) / event.capacity) * 100);
          const width = metric === "registrations" ? `${Math.round((value / max) * 100)}%` : `${value}%`;
          return (
            <div key={event.id}>
              <div className="mb-2 flex justify-between gap-4 text-sm">
                <span className="truncate font-medium">{event.name}</span>
                <span className="shrink-0 font-bold">
                  {metric === "registrations" ? `${value} booked` : `${value}%`}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full",
                    metric === "occupancy" && value >= 80 ? "bg-destructive" : "bg-primary",
                  )}
                  style={{ width }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function AdminEvents({ events, eventsLoading, refreshEvents }: AppContextValue) {
  usePageMeta("Manage Events | CampusFlow", "Review, share, and monitor all campus events.");
  const { showToast } = useToast();
  const [clearing, setClearing] = useState(false);
  const removeAll = async () => {
    if (
      !window.confirm(
        `Remove all ${events.length} event${events.length === 1 ? "" : "s"} and every related booking? This cannot be undone.`,
      )
    )
      return;
    setClearing(true);
    try {
      await clearAllEvents();
      await refreshEvents();
      try {
        await window.genmb.realtime.publish("cms:events", { type: "all-events-deleted" });
      } catch (syncError) {
        showToast(
          "info",
          "All events removed",
          `Other open dashboards may need a refresh: ${syncError instanceof Error ? syncError.message : "live sync was delayed."}`,
        );
        return;
      }
      showToast("success", "All events removed", "Every event and related booking has been permanently deleted.");
    } catch (error) {
      showToast("error", "Events not removed", error instanceof Error ? error.message : "Please try again.");
    } finally {
      setClearing(false);
    }
  };
  const headerAction = (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="secondary"
        className="border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground"
        loading={clearing}
        disabled={eventsLoading || events.length === 0}
        onClick={removeAll}
      >
        <Trash2 size={16} />
        Remove all
      </Button>
      <Link to="/admin/create-event">
        <Button>
          <Plus size={16} />
          Create event
        </Button>
      </Link>
    </div>
  );
  return (
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Event management"
        title="All campus events"
        description="Review capacities, share a registration link, and open live event operations."
        action={headerAction}
      />
      {eventsLoading ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <EventSkeletons />
        </div>
      ) : events.length ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <AdminEventCard key={event.id} event={event} refreshEvents={refreshEvents} />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState
            icon={<CalendarDays size={24} />}
            title="No events yet"
            description="Create a campus event to begin allocating seats and accepting registrations."
            action={
              <Link to="/admin/create-event">
                <Button>Create event</Button>
              </Link>
            }
          />
        </div>
      )}
    </div>
  );
}

function AdminEventCard({ event, refreshEvents }: { event: EventRecord; refreshEvents: () => Promise<void> }) {
  const { showToast } = useToast();
  const [shareOpen, setShareOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const shareLink = `${window.location.origin}${window.location.pathname}#/event/${event.id}`;
  const copy = async () => {
    try {
      await copyText(shareLink);
      showToast("success", "Event link copied", "Ready to paste into a campus announcement.");
    } catch (error) {
      showToast(
        "error",
        "Copy failed",
        error instanceof Error ? error.message : "Select and copy the link from the event QR section.",
      );
    }
  };
  const share = async () => {
    if (!navigator.share) {
      setShareOpen(true);
      return;
    }
    try {
      await navigator.share({ title: event.name, text: `Reserve a seat for ${event.name}`, url: shareLink });
      showToast("success", "Event link shared", "Your event registration link was sent.");
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        setShareOpen(true);
        showToast("info", "Choose a sharing option", "Use the link, QR code, or email option in the share panel.");
      }
    }
  };
  const remove = async () => {
    if (!window.confirm(`Remove “${event.name}”? This permanently deletes the event and its attendee bookings.`))
      return;
    setDeleting(true);
    try {
      await deleteEvent(event.id);
      await refreshEvents();
      try {
        await window.genmb.realtime.publish("cms:events", { type: "event-deleted", eventId: event.id });
      } catch (syncError) {
        showToast(
          "info",
          "Event removed",
          `Other open dashboards may need a refresh: ${syncError instanceof Error ? syncError.message : "live sync was delayed."}`,
        );
        return;
      }
      showToast("success", "Event removed", `${event.name} and its attendee bookings have been deleted.`);
    } catch (error) {
      showToast("error", "Event not removed", error instanceof Error ? error.message : "Please try again.");
    } finally {
      setDeleting(false);
    }
  };
  return (
    <>
      <article className="overflow-hidden rounded-xl border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <div className="aspect-[16/8] bg-muted">
          <img
            data-genmb-img={event.name}
            src={event.image}
            alt={`${event.name} event`}
            width="900"
            height="600"
            className="size-full object-cover"
            onError={(image) => {
              image.currentTarget.style.opacity = "0";
            }}
          />
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">{event.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {formatDate(event.date)} · {event.venue}
              </p>
            </div>
            <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-primary">
              {availableSeats(event)} open
            </span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${Math.round((occupiedSeats(event) / event.capacity) * 100)}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {occupiedSeats(event)} of {event.capacity} seats booked
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button variant="secondary" className="min-h-9 px-3 py-2" onClick={copy} disabled={deleting}>
              <Copy size={15} />
              Copy link
            </Button>
            <Button variant="secondary" className="min-h-9 px-3 py-2" onClick={share} disabled={deleting}>
              <ExternalLink size={15} />
              Share
            </Button>
            <Link to="/admin/seat-allocation" className="col-span-2">
              <Button variant="secondary" className="w-full" disabled={deleting}>
                Manage seats
              </Button>
            </Link>
            <Button
              variant="secondary"
              className="col-span-2 min-h-9 border-destructive/30 px-3 py-2 text-destructive hover:bg-destructive hover:text-destructive-foreground"
              onClick={remove}
              loading={deleting}
            >
              <Trash2 size={15} />
              Remove event
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            disabled={deleting}
            aria-label={`Open ${event.name} QR code and sharing options`}
            className="mt-4 flex w-full items-center justify-between rounded-lg bg-accent p-3 text-left transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>
              <span className="block text-xs font-bold text-primary">Share QR code</span>
              <span className="mt-1 block text-xs text-muted-foreground">Tap to enlarge, download, or share</span>
            </span>
            <QRCodeSVG value={shareLink} size={58} level="M" title={`${event.name} registration QR code`} />
          </button>
        </div>
      </article>
      {shareOpen && <ShareEventDialog event={event} shareLink={shareLink} onClose={() => setShareOpen(false)} />}
    </>
  );
}

function ShareEventDialog({
  event,
  shareLink,
  onClose,
}: {
  event: EventRecord;
  shareLink: string;
  onClose: () => void;
}) {
  const { showToast } = useToast();
  const [copying, setCopying] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const qrId = `share-qr-${event.id}`;
  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const handleKeyDown = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === "Escape") {
        onClose();
        return;
      }
      if (keyboardEvent.key !== "Tab") return;
      const dialog = closeRef.current?.closest<HTMLElement>("[role=dialog]");
      const focusable = dialog?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (keyboardEvent.shiftKey && document.activeElement === first) {
        keyboardEvent.preventDefault();
        last.focus();
      } else if (!keyboardEvent.shiftKey && document.activeElement === last) {
        keyboardEvent.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, [onClose]);
  const copy = async () => {
    setCopying(true);
    try {
      await copyText(shareLink);
      showToast("success", "Event link copied", "Ready to paste into your campus announcement.");
    } catch (error) {
      showToast(
        "error",
        "Copy failed",
        error instanceof Error ? error.message : "Select and copy the link shown above.",
      );
    } finally {
      setCopying(false);
    }
  };
  const downloadQr = async () => {
    setDownloading(true);
    try {
      const svg = document.getElementById(qrId);
      if (!svg) throw new Error("The QR code is not ready yet. Please try again.");
      const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${event.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-registration-qr.svg`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      showToast("success", "QR code downloaded", "It is ready to share in your campus announcement.");
    } catch (error) {
      showToast("error", "QR download failed", error instanceof Error ? error.message : "Please try again.");
    } finally {
      setDownloading(false);
    }
  };
  const emailHref = `mailto:?subject=${encodeURIComponent(`Register for ${event.name}`)}&body=${encodeURIComponent(`Reserve a seat for ${event.name}: ${shareLink}`)}`;
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-foreground/45 p-4 sm:items-center"
      role="presentation"
      onMouseDown={(click) => {
        if (click.target === click.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={`share-${event.id}`}
        className="animate-in my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl border bg-card p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.15em] text-primary">Share event</p>
            <h2 id={`share-${event.id}`} className="mt-1 text-xl font-bold">
              {event.name}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close share panel"
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X size={19} />
          </button>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Send students this registration link or let them scan the QR code to choose an available seat.
        </p>
        <label className="mt-5 block text-sm font-semibold" htmlFor={`share-link-${event.id}`}>
          Registration link
        </label>
        <input
          id={`share-link-${event.id}`}
          readOnly
          value={shareLink}
          onFocus={(input) => input.currentTarget.select()}
          className="mt-2 h-11 w-full rounded-lg border bg-background px-3 text-sm text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
        />
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button type="button" className="flex-1" loading={copying} onClick={copy}>
            <Copy size={16} />
            Copy link
          </Button>
          <a href={emailHref} className="flex-1">
            <Button type="button" variant="secondary" className="w-full">
              <ExternalLink size={16} />
              Email link
            </Button>
          </a>
        </div>
        <a href={shareLink} target="_blank" rel="noreferrer" className="mt-3 block">
          <Button type="button" variant="secondary" className="w-full">
            <ExternalLink size={16} />
            Open registration page
          </Button>
        </a>
        <div className="mt-5 flex flex-col items-center rounded-xl bg-accent p-5">
          <QRCodeSVG
            id={qrId}
            value={shareLink}
            size={240}
            level="M"
            includeMargin
            title={`${event.name} registration QR code`}
            className="h-auto max-w-full shrink-0"
          />
          <p className="mt-3 text-center text-sm text-muted-foreground">Scan this large code to open the registration page.</p>
          <Button type="button" variant="secondary" className="mt-4" loading={downloading} onClick={downloadQr}>
            <Download size={16} />
            Download QR code
          </Button>
        </div>
      </section>
    </div>
  );
}

function CreateEvent({ refreshEvents }: AppContextValue) {
  usePageMeta(
    "Create Event | CampusFlow",
    "Create a college event, set capacity, and generate a shareable registration link.",
  );
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    date: "2026-10-16",
    time: "18:00",
    venue: "",
    capacity: "60",
    image: "https://picsum.photos/seed/new-campus-event/900/600",
    deadline: "2026-10-14",
    boxes: "1",
    rows: "6",
    seatsPerRow: "10",
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [createdEvent, setCreatedEvent] = useState<EventRecord | null>(null);
  const [copying, setCopying] = useState(false);
  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));
  const registrationLink = createdEvent
    ? `${window.location.origin}${window.location.pathname}#/event/${createdEvent.id}`
    : "";
  const copyRegistrationLink = async () => {
    if (!registrationLink) return;
    setCopying(true);
    try {
      await copyText(registrationLink);
      showToast("success", "Registration link copied", "Share it with students so they can choose an available seat.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Select and copy the registration link shown above.");
    } finally {
      setCopying(false);
    }
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const capacity = Number(form.capacity);
    const boxesCount = Number(form.boxes);
    const rows = Number(form.rows);
    const seatsPerRow = Number(form.seatsPerRow);
    const layoutCapacity = boxesCount * rows * seatsPerRow;
    if (
      !form.name ||
      !form.description ||
      !form.venue ||
      !form.date ||
      !form.deadline ||
      capacity < 1 ||
      boxesCount < 1 ||
      boxesCount > 12 ||
      rows < 1 ||
      rows > 26 ||
      seatsPerRow < 1
    ) {
      setError("Complete all required fields with valid values. You can create between 1 and 12 seating boxes.");
      return;
    }
    if (layoutCapacity !== capacity) {
      setError(
        `Your ${boxesCount} seating box${boxesCount === 1 ? "" : "es"} will hold ${layoutCapacity} seats (${rows} rows × ${seatsPerRow} seats each), but capacity is ${capacity}. Update the values so they match.`,
      );
      return;
    }
    if (form.deadline > form.date) {
      setError("The registration deadline must be on or before the event date.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const id = `${form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}-${crypto.randomUUID().slice(0, 5)}`;
      const seatBoxes: SeatBox[] = Array.from({ length: boxesCount }, (_, index) => ({
        id: `box-${index + 1}`,
        name: boxesCount === 1 ? "Main Hall" : `Seating Box ${index + 1}`,
        rows,
        seatsPerRow,
      }));
      const record: EventRecord = {
        id,
        name: form.name,
        description: form.description,
        date: form.date,
        time: form.time,
        venue: form.venue,
        organizer: "Campus Events Office",
        capacity,
        image: form.image || `https://picsum.photos/seed/${id}/900/600`,
        registrationDeadline: form.deadline,
        rows,
        seatsPerRow,
        seatBoxes,
        seats: createSeatsForBoxes(seatBoxes),
        createdAt: new Date().toISOString(),
      };
      await saveEvent(record);
      await refreshEvents();
      setCreatedEvent(record);
      showToast("success", "Event created", "Your registration link is ready to share.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to create this event.");
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="mx-auto max-w-4xl">
      <SectionHeader
        eyebrow="Event setup"
        title="Create a new event"
        description="Start with the essentials. You can refine the seating layout and share the registration link next."
      />
      {error && (
        <div className="mt-6 rounded-xl border border-destructive/30 bg-card p-4 text-sm text-destructive" role="alert">
          {error}
        </div>
      )}
      <form onSubmit={submit} className="mt-8 rounded-xl border bg-card p-5 shadow-sm sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Event name" id="event-name">
            <Input
              id="event-name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="e.g. Design Showcase"
            />
          </Field>
          <Field label="Venue" id="event-venue">
            <Input
              id="event-venue"
              value={form.venue}
              onChange={(event) => update("venue", event.target.value)}
              placeholder="Main Auditorium"
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Description" id="event-description">
              <textarea
                id="event-description"
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
                className="min-h-28 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="What should students know about this event?"
              />
            </Field>
          </div>
          <Field label="Date" id="event-date">
            <Input
              id="event-date"
              type="date"
              value={form.date}
              onChange={(event) => update("date", event.target.value)}
            />
          </Field>
          <Field label="Time" id="event-time">
            <Input
              id="event-time"
              type="time"
              value={form.time}
              onChange={(event) => update("time", event.target.value)}
            />
          </Field>
          <Field label="Total capacity" id="event-capacity">
            <Input
              id="event-capacity"
              type="number"
              min="1"
              value={form.capacity}
              onChange={(event) => update("capacity", event.target.value)}
            />
          </Field>
          <Field label="Registration deadline" id="event-deadline">
            <Input
              id="event-deadline"
              type="date"
              value={form.deadline}
              onChange={(event) => update("deadline", event.target.value)}
            />
          </Field>
          <Field label="How many seating boxes?" id="event-boxes">
            <Input
              id="event-boxes"
              type="number"
              min="1"
              max="12"
              value={form.boxes}
              onChange={(event) => update("boxes", event.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Use boxes for sections such as VIP, left wing, right wing, or balcony.
            </p>
          </Field>
          <Field label="Rows in each box" id="event-rows">
            <Input
              id="event-rows"
              type="number"
              min="1"
              max="26"
              value={form.rows}
              onChange={(event) => update("rows", event.target.value)}
            />
          </Field>
          <Field label="Seats per row in each box" id="event-seats-per-row">
            <Input
              id="event-seats-per-row"
              type="number"
              min="1"
              value={form.seatsPerRow}
              onChange={(event) => update("seatsPerRow", event.target.value)}
            />
          </Field>
          <div className="rounded-lg border bg-accent p-3 text-sm sm:col-span-2">
            <p className="font-semibold text-primary">
              Layout preview: {Math.max(0, Number(form.boxes) || 0)} box{Number(form.boxes) === 1 ? "" : "es"} ×{" "}
              {Math.max(0, Number(form.rows) || 0)} rows × {Math.max(0, Number(form.seatsPerRow) || 0)} seats ={" "}
              <span className="text-foreground">
                {Math.max(0, Number(form.boxes) || 0) *
                  Math.max(0, Number(form.rows) || 0) *
                  Math.max(0, Number(form.seatsPerRow) || 0)}{" "}
                total seats
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              This total must match the event capacity before you create the event.
            </p>
          </div>
          <div className="sm:col-span-2">
            <Field label="Event image URL" id="event-image">
              <Input
                id="event-image"
                type="url"
                value={form.image}
                onChange={(event) => update("image", event.target.value)}
                placeholder="https://..."
              />
            </Field>
            <p className="mt-1 text-xs text-muted-foreground">
              A distinct image is prefilled; replace it with an approved campus event image when ready.
            </p>
          </div>
        </div>
        <div className="mt-8 flex justify-end">
          <Button type="submit" loading={pending} disabled={Boolean(createdEvent)}>
            Create event and generate link
          </Button>
        </div>
      </form>
      {createdEvent && (
        <section className="mt-6 rounded-xl border border-primary/25 bg-accent p-5 shadow-sm" aria-live="polite">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.15em] text-primary">Event ready to share</p>
              <h2 className="mt-1 text-xl font-bold">{createdEvent.name}</h2>
              <p className="mt-2 break-all rounded-lg bg-card px-3 py-2 text-sm text-muted-foreground">
                {registrationLink}
              </p>
            </div>
            <div className="shrink-0 rounded-lg bg-card p-2">
              <QRCodeSVG
                value={registrationLink}
                size={112}
                level="M"
                title={`${createdEvent.name} registration QR code`}
              />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button type="button" variant="secondary" loading={copying} onClick={copyRegistrationLink}>
              <Copy size={16} />
              Copy link
            </Button>
            <Link to={`/event/${createdEvent.id}`}>
              <Button type="button" variant="secondary">
                <ExternalLink size={16} />
                Open registration page
              </Button>
            </Link>
            <Button type="button" onClick={() => navigate("/admin/events")}>
              Go to events
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}

function SeatAllocation({ events, refreshEvents }: AppContextValue) {
  usePageMeta(
    "Seat Allocation | CampusFlow",
    "Create named seating boxes, generate seats, and control individual availability.",
  );
  const { showToast } = useToast();
  const [eventId, setEventId] = useState(events[0]?.id ?? "");
  const [boxCount, setBoxCount] = useState("1");
  const [boxes, setBoxes] = useState<SeatBox[]>([]);
  const [mode, setMode] = useState<"blocked" | "reserved">("blocked");
  const [pending, setPending] = useState(false);
  const selectedEvent = events.find((event) => event.id === eventId);
  useEffect(() => {
    if (selectedEvent) {
      const existing = eventSeatBoxes(selectedEvent);
      setBoxes(existing);
      setBoxCount(String(existing.length));
    }
  }, [selectedEvent?.id]);
  const changeBoxCount = (value: string) => {
    setBoxCount(value);
    const count = Math.max(1, Math.min(12, Number(value) || 1));
    setBoxes((current) =>
      Array.from(
        { length: count },
        (_, index) => current[index] ?? { id: `box-${index + 1}`, name: `Box ${index + 1}`, rows: 1, seatsPerRow: 10 },
      ),
    );
  };
  const updateBox = (index: number, field: keyof SeatBox, value: string) =>
    setBoxes((current) =>
      current.map((box, boxIndex) =>
        boxIndex === index
          ? { ...box, [field]: field === "name" || field === "id" ? value : Math.max(1, Number(value) || 1) }
          : box,
      ),
    );
  const totalCapacity = boxes.reduce((sum, box) => sum + box.rows * box.seatsPerRow, 0);
  const generate = async () => {
    if (!selectedEvent) return;
    if (
      !boxes.length ||
      boxes.some((box) => !box.name.trim() || box.rows < 1 || box.rows > 26 || box.seatsPerRow < 1)
    ) {
      showToast("error", "Complete every box", "Give each box a name, 1–26 rows, and at least one seat per row.");
      return;
    }
    if (new Set(boxes.map((box) => box.name.trim().toLowerCase())).size !== boxes.length) {
      showToast("error", "Box names must be unique", "Use a different name for each seating box.");
      return;
    }
    if (occupiedSeats(selectedEvent) > 0) {
      showToast(
        "error",
        "Layout locked",
        "Booked seats exist. Only seat statuses can be adjusted without disrupting attendees.",
      );
      return;
    }
    const normalizedBoxes = boxes.map((box, index) => ({ ...box, id: `box-${index + 1}`, name: box.name.trim() }));
    setPending(true);
    try {
      const updated: EventRecord = {
        ...selectedEvent,
        rows: normalizedBoxes.reduce((sum, box) => sum + box.rows, 0),
        seatsPerRow: Math.max(...normalizedBoxes.map((box) => box.seatsPerRow)),
        capacity: normalizedBoxes.reduce((sum, box) => sum + box.rows * box.seatsPerRow, 0),
        seatBoxes: normalizedBoxes,
        seats: createSeatsForBoxes(normalizedBoxes),
      };
      await saveEvent(updated);
      await refreshEvents();
      await window.genmb.realtime.publish("cms:events", { type: "layout-updated", eventId: updated.id });
      showToast(
        "success",
        "Box layout generated",
        `${updated.capacity} seats are ready across ${normalizedBoxes.length} named boxes.`,
      );
    } catch (error) {
      showToast("error", "Layout not saved", error instanceof Error ? error.message : "Please try again.");
    } finally {
      setPending(false);
    }
  };
  const toggle = async (seat: Seat) => {
    if (!selectedEvent || seat.status === "booked") return;
    setPending(true);
    try {
      const targetStatus: SeatStatus = seat.status === mode ? "available" : mode;
      const updated = {
        ...selectedEvent,
        seats: selectedEvent.seats.map((item) => (item.id === seat.id ? { ...item, status: targetStatus } : item)),
      };
      await saveEvent(updated);
      await refreshEvents();
      await window.genmb.realtime.publish("cms:events", { type: "seat-updated", eventId: updated.id, seatId: seat.id });
      showToast(
        "success",
        targetStatus === "available" ? `${seat.id} released` : `${seat.id} marked ${targetStatus}`,
        "Seat availability has updated.",
      );
    } catch (error) {
      showToast("error", "Seat update failed", error instanceof Error ? error.message : "Please try again.");
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Seat allocation"
        title="Shape the room with named boxes"
        description="Choose how many seating boxes the venue needs, name each one, then set its rows and seats per row."
      />
      <div className="mt-8 grid gap-6 xl:grid-cols-[24rem_1fr]">
        <aside className="h-fit rounded-xl border bg-card p-5 shadow-sm">
          <Field label="Event" id="seat-event">
            <select
              id="seat-event"
              value={eventId}
              onChange={(event) => setEventId(event.target.value)}
              className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="How many seating boxes?" id="box-count">
            <Input
              id="box-count"
              type="number"
              min="1"
              max="12"
              value={boxCount}
              onChange={(event) => changeBoxCount(event.target.value)}
            />
          </Field>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            For example: VIP, Left Wing, Right Wing, or Balcony. Each box has its own seat layout.
          </p>
          <div className="mt-5 space-y-4">
            {boxes.map((box, index) => (
              <div key={box.id} className="rounded-lg border bg-background p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-primary">Box {index + 1}</p>
                <Field label="Box name" id={`box-name-${box.id}`}>
                  <Input
                    id={`box-name-${box.id}`}
                    value={box.name}
                    onChange={(event) => updateBox(index, "name", event.target.value)}
                    placeholder="e.g. VIP Section"
                  />
                </Field>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <Field label="Rows" id={`box-rows-${box.id}`}>
                    <Input
                      id={`box-rows-${box.id}`}
                      type="number"
                      min="1"
                      max="26"
                      value={String(box.rows)}
                      onChange={(event) => updateBox(index, "rows", event.target.value)}
                    />
                  </Field>
                  <Field label="Seats / row" id={`box-seats-${box.id}`}>
                    <Input
                      id={`box-seats-${box.id}`}
                      type="number"
                      min="1"
                      value={String(box.seatsPerRow)}
                      onChange={(event) => updateBox(index, "seatsPerRow", event.target.value)}
                    />
                  </Field>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{box.rows * box.seatsPerRow} seats in this box</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            New total capacity: <strong>{totalCapacity}</strong>
          </p>
          <Button className="mt-4 w-full" loading={pending} onClick={generate}>
            Generate box seating layout
          </Button>
          <div className="mt-8 border-t pt-5">
            <p className="text-sm font-bold">Seat action</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                variant={mode === "blocked" ? "primary" : "secondary"}
                disabled={pending}
                onClick={() => setMode("blocked")}
              >
                Block
              </Button>
              <Button
                variant={mode === "reserved" ? "primary" : "secondary"}
                disabled={pending}
                onClick={() => setMode("reserved")}
              >
                Reserve
              </Button>
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Click a non-booked seat to apply the active status. Click it again to release it.
            </p>
          </div>
        </aside>
        {selectedEvent ? (
          <section className="rounded-xl border bg-card p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold">{selectedEvent.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {eventSeatBoxes(selectedEvent).length} named boxes · {selectedEvent.capacity} total capacity
                </p>
              </div>
              <div className="flex gap-2 text-xs">
                <SeatLegend className="bg-secondary" label="Available" />
                <SeatLegend className="bg-destructive" label="Booked" />
                <SeatLegend className="bg-muted" label="Blocked / reserved" />
              </div>
            </div>
            <div className="mt-6 space-y-5">
              {eventSeatBoxes(selectedEvent).map((box) => (
                <div key={box.id} className="overflow-x-auto rounded-lg border bg-background p-4">
                  <div className="min-w-[34rem]">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-bold">{box.name}</h3>
                      <span className="text-xs text-muted-foreground">
                        {box.rows} rows · {box.seatsPerRow} seats per row
                      </span>
                    </div>
                    <div className="mb-5 rounded-md bg-foreground py-2 text-center text-xs font-bold tracking-[.18em] text-background">
                      STAGE / FRONT
                    </div>
                    <div className="space-y-2">
                      {Array.from({ length: box.rows }, (_, index) => String.fromCharCode(65 + index)).map((row) => (
                        <div key={row} className="flex items-center gap-2">
                          <span className="w-5 text-xs font-bold text-muted-foreground">{row}</span>
                          <div
                            className="grid flex-1 gap-1.5"
                            style={{ gridTemplateColumns: `repeat(${box.seatsPerRow}, minmax(0, 1fr))` }}
                          >
                            {selectedEvent.seats
                              .filter(
                                (seat) =>
                                  (seat.boxId ? seat.boxId === box.id : box.id === "main") &&
                                  seat.id.split("-").pop()?.startsWith(row),
                              )
                              .map((seat) => (
                                <button
                                  key={seat.id}
                                  disabled={pending || seat.status === "booked"}
                                  onClick={() => toggle(seat)}
                                  aria-label={`${box.name} ${seat.id}, ${seat.status}`}
                                  className={cn(
                                    "aspect-square rounded text-[10px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-75",
                                    seat.status === "available"
                                      ? "bg-secondary text-secondary-foreground hover:-translate-y-0.5"
                                      : seat.status === "booked"
                                        ? "bg-destructive text-destructive-foreground"
                                        : "bg-muted text-muted-foreground hover:bg-accent",
                                  )}
                                >
                                  {seat.id.split("-").pop()?.slice(1)}
                                </button>
                              ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <EmptyState
            icon={<ClipboardCheck size={24} />}
            title="No event selected"
            description="Create an event first, then return here to allocate its seats."
            action={
              <Link to="/admin/create-event">
                <Button>Create event</Button>
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}

function Participants({ events }: AppContextValue) {
  usePageMeta("Participants | CampusFlow", "Review student registrations and assigned seats across events.");
  const rows = events.flatMap((event) =>
    event.seats.filter((seat) => seat.status === "booked").map((seat) => ({ event, seat })),
  );
  return (
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Participants"
        title="Confirmed registrations"
        description="A live roster of booked seats across every current campus event."
      />
      {rows.length ? (
        <div className="mt-8 overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-muted text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Participant</th>
                  <th className="px-4 py-3">Event</th>
                  <th className="px-4 py-3">Venue</th>
                  <th className="px-4 py-3 text-right">Seat</th>
                  <th className="px-4 py-3">Booking ID</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ event, seat }) => (
                  <tr key={`${event.id}-${seat.id}`} className="border-t hover:bg-muted/50">
                    <td className="px-4 py-3 font-semibold">{seat.bookedByName || "Registered student"}</td>
                    <td className="px-4 py-3">
                      {event.name}
                      <p className="mt-1 text-xs text-muted-foreground">{formatDate(event.date)}</p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{event.venue}</td>
                    <td className="px-4 py-3 text-right font-bold">{seat.id}</td>
                    <td className="px-4 py-3 font-mono text-xs">{seat.bookingId || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState
            icon={<Users size={24} />}
            title="No participants yet"
            description="Confirmed student registrations will appear here as soon as seats are booked."
            action={
              <Link to="/admin/events">
                <Button>Review events</Button>
              </Link>
            }
          />
        </div>
      )}
    </div>
  );
}

function CrowdMonitoring({ events }: AppContextValue) {
  usePageMeta("Crowd Monitoring | CampusFlow", "Track live event capacity and venue crowd health.");
  const [selectedId, setSelectedId] = useState(events[0]?.id ?? "");
  const selected = events.find((event) => event.id === selectedId);
  useEffect(() => {
    if (!selected && events[0]) setSelectedId(events[0].id);
  }, [events, selected]);
  if (!selected)
    return (
      <EmptyState
        icon={<MonitorUp size={24} />}
        title="No events to monitor"
        description="Create an event to start monitoring crowd capacity."
        action={
          <Link to="/admin/create-event">
            <Button>Create event</Button>
          </Link>
        }
      />
    );
  const occupied = occupiedSeats(selected);
  const percent = Math.round((occupied / selected.capacity) * 100);
  const full = occupied >= selected.capacity || availableSeats(selected) === 0;
  const near = percent >= 80 && !full;
  const label = full ? "VENUE FULL" : near ? "Near capacity" : "Safe";
  const tone = full ? "text-destructive" : near ? "text-foreground" : "text-primary";
  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        eyebrow="Live monitoring"
        title="Crowd capacity control"
        description="Occupancy responds instantly to confirmed student bookings."
        action={
          <label className="text-sm font-semibold">
            Event{" "}
            <select
              value={selectedId}
              onChange={(event) => setSelectedId(event.target.value)}
              className="ml-2 h-10 rounded-lg border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.name}
                </option>
              ))}
            </select>
          </label>
        }
      />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_.9fr]">
        <section className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[.15em] text-muted-foreground">{selected.name}</p>
          <div className="mt-8 flex items-end gap-3">
            <p className="text-6xl font-bold tracking-tight">{occupied}</p>
            <p className="mb-2 text-xl font-semibold text-muted-foreground">/ {selected.capacity}</p>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">current crowd / maximum capacity</p>
          <div className="mt-8 h-5 overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                full ? "bg-destructive" : near ? "bg-primary" : "bg-secondary",
              )}
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="mt-4 flex justify-between text-sm font-semibold">
            <span>{percent}% occupied</span>
            <span>{availableSeats(selected)} seats open</span>
          </div>
          {near && (
            <div className="mt-6 rounded-xl border border-primary/30 bg-accent p-4 text-sm">
              <strong>Capacity warning.</strong> This event has reached 80% occupancy. Prepare entry controls and
              overflow communications.
            </div>
          )}
          {full && (
            <div className="mt-6 rounded-xl border border-destructive/30 bg-card p-4 text-sm text-destructive">
              <strong>VENUE FULL.</strong> New bookings are stopped until capacity is adjusted.
            </div>
          )}
        </section>
        <aside className="rounded-2xl border bg-card p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[.15em] text-muted-foreground">Venue status</p>
          <div className="mt-6 grid size-20 place-items-center rounded-full bg-accent text-primary">
            <MonitorUp size={34} />
          </div>
          <h2 className={cn("mt-5 text-3xl font-bold", tone)}>{label}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {full
              ? "Booking controls are automatically closed."
              : near
                ? "Keep an eye on arrivals and prepare your entry team."
                : "There is comfortable room for more registrations."}
          </p>
          <dl className="mt-8 space-y-4 border-t pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Booked seats</dt>
              <dd className="font-bold">{occupied}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Blocked / reserved</dt>
              <dd className="font-bold">
                {selected.seats.filter((seat) => seat.status === "blocked" || seat.status === "reserved").length}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Open for booking</dt>
              <dd className="font-bold">{availableSeats(selected)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

function Reports({ events }: AppContextValue) {
  usePageMeta("Event Reports | CampusFlow", "Export event registrations, seat occupancy, and crowd statistics.");
  const { showToast } = useToast();
  const totalBooked = events.reduce((sum, event) => sum + occupiedSeats(event), 0);
  const totalCapacity = events.reduce((sum, event) => sum + event.capacity, 0);
  const download = async () => {
    try {
      const report = events.map((event) => ({
        event: event.name,
        date: event.date,
        venue: event.venue,
        capacity: event.capacity,
        booked: occupiedSeats(event),
        available: availableSeats(event),
        occupancyPercent: Math.round((occupiedSeats(event) / event.capacity) * 100),
      }));
      const blob = new Blob(
        [
          JSON.stringify(
            {
              generatedAt: new Date().toISOString(),
              summary: { totalEvents: events.length, totalBooked, totalCapacity },
              events: report,
            },
            null,
            2,
          ),
        ],
        { type: "application/json" },
      );
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `campusflow-event-report-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      showToast("success", "Report downloaded", "Your live event report has been saved as JSON.");
    } catch (error) {
      showToast("error", "Download failed", error instanceof Error ? error.message : "Please try again.");
    }
  };
  return (
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Reports"
        title="Event performance at a glance"
        description="Use live seat and crowd data to plan future campus experiences."
        action={
          <Button onClick={download}>
            <Download size={16} />
            Download report
          </Button>
        }
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <ReportMetric label="Events" value={events.length} />
        <ReportMetric label="Total registrations" value={totalBooked} />
        <ReportMetric
          label="Overall occupancy"
          value={`${totalCapacity ? Math.round((totalBooked / totalCapacity) * 100) : 0}%`}
        />
      </div>
      <div className="mt-8 overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-muted text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Event</th>
                <th className="px-4 py-3 text-right">Capacity</th>
                <th className="px-4 py-3 text-right">Booked</th>
                <th className="px-4 py-3 text-right">Available</th>
                <th className="px-4 py-3">Occupancy</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => {
                const percent = Math.round((occupiedSeats(event) / event.capacity) * 100);
                return (
                  <tr key={event.id} className="border-t hover:bg-muted/50">
                    <td className="px-4 py-3 font-semibold">
                      {event.name}
                      <p className="mt-1 text-xs font-normal text-muted-foreground">{event.venue}</p>
                    </td>
                    <td className="px-4 py-3 text-right">{event.capacity}</td>
                    <td className="px-4 py-3 text-right">{occupiedSeats(event)}</td>
                    <td className="px-4 py-3 text-right">{availableSeats(event)}</td>
                    <td className="px-4 py-3">
                      <div className="flex min-w-40 items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className={cn("h-full rounded-full", percent >= 80 ? "bg-destructive" : "bg-primary")}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="w-9 text-right font-semibold">{percent}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ReportMetric({ label, value }: { label: string; value: string | number }) {
  return (
    <article className="rounded-xl border bg-card p-5 shadow-sm">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </article>
  );
}
function AdminProfile({ user }: { user: GenMBUser }) {
  usePageMeta("Admin Profile | CampusFlow", "Review your CampusFlow administrator account.");
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeader
        eyebrow="Administrator"
        title="Profile"
        description="This account has access to event operations and crowd monitoring."
      />
      <div className="mt-8 rounded-xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <Avatar user={user} />
          <div>
            <h2 className="text-xl font-bold">{user.name || "Campus Administrator"}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-accent p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Role</p>
            <p className="mt-1 font-semibold text-primary">Event administrator</p>
          </div>
          <div className="rounded-lg bg-accent p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Permissions</p>
            <p className="mt-1 font-semibold">Full event operations</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
