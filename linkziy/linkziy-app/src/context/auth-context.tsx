import * as React from "react";
import { sleep } from "@/lib/utils";

export interface AuthUser {
  name: string;
  email: string;
  company: string;
  plan: "Starter" | "Pro" | "Scale";
  avatarColor: string;
  onboarded: boolean;
}

interface CredentialRecord {
  password: string;
  profile: AuthUser;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (name: string, email: string, password: string) => Promise<AuthUser>;
  logout: () => void;
  updateUser: (partial: Partial<AuthUser>) => void;
}

const SESSION_KEY = "linkziy_auth_user";
const CREDENTIALS_KEY = "linkziy_credentials";

const DEMO_EMAIL = "jordan@northpeak.com";
const DEMO_PASSWORD = "password123";

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

function getCredentials(): Record<string, CredentialRecord> {
  try {
    const raw = localStorage.getItem(CREDENTIALS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setCredentials(creds: Record<string, CredentialRecord>) {
  localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(creds));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Seed a demo account once so the app is explorable without registering first.
    const creds = getCredentials();
    if (!creds[DEMO_EMAIL]) {
      creds[DEMO_EMAIL] = {
        password: DEMO_PASSWORD,
        profile: {
          name: "Jordan Casey",
          email: DEMO_EMAIL,
          company: "Northpeak",
          plan: "Pro",
          avatarColor: "#7c5cff",
          onboarded: true,
        },
      };
      setCredentials(creds);
    }

    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore corrupted session
    } finally {
      setIsLoading(false);
    }
  }, []);

  const persist = (u: AuthUser | null) => {
    setUser(u);
    if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    else localStorage.removeItem(SESSION_KEY);
  };

  const login: AuthContextValue["login"] = async (email, password) => {
    await sleep(700);
    const key = email.trim().toLowerCase();
    const creds = getCredentials();
    const record = creds[key];
    if (!record) {
      throw new Error("No account found with that email. Try creating one instead.");
    }
    if (record.password !== password) {
      throw new Error("Incorrect password. Please try again.");
    }
    persist(record.profile);
    return record.profile;
  };

  const register: AuthContextValue["register"] = async (name, email, password) => {
    await sleep(800);
    const key = email.trim().toLowerCase();
    const creds = getCredentials();
    if (creds[key]) {
      throw new Error("An account with that email already exists. Try logging in instead.");
    }
    const profile: AuthUser = {
      name: name || "New user",
      email: key,
      company: "",
      plan: "Starter",
      avatarColor: "#36e2b4",
      onboarded: false,
    };
    creds[key] = { password, profile };
    setCredentials(creds);
    persist(profile);
    return profile;
  };

  const logout = () => persist(null);

  const updateUser = (partial: Partial<AuthUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...partial };
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
      const creds = getCredentials();
      const key = updated.email.trim().toLowerCase();
      if (creds[key]) {
        creds[key].profile = updated;
        setCredentials(creds);
      }
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
