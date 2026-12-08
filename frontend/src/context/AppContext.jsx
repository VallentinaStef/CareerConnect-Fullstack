
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { seedJobs, seedCandidates } from '../data/seed';
import { getProfileAPI } from '../services/auth';

const C = createContext(null);

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem('cc_token')
  );

  const [user, setUser] = useState(
    () => read('cc_user', null)
  );

  const [authLoading, setAuthLoading] = useState(
    () => Boolean(localStorage.getItem('cc_token'))
  );

  const [jobs, setJobs] = useState(
    () => read('cc_jobs', seedJobs)
  );

  const [saved, setSaved] = useState(
    () => read('cc_saved', [])
  );

  const [applications, setApplications] = useState(
    () => read('cc_apps', [])
  );

  const [candidates, setCandidates] = useState(
    () => read('cc_candidates', seedCandidates)
  );

  // Verifikasi token saat aplikasi dibuka kembali
  useEffect(() => {
    let active = true;

    async function verifySession() {
      if (!token) {
        setUser(null);
        setAuthLoading(false);
        return;
      }

      try {
        const profile = await getProfileAPI(token);

        if (!active) return;

        setUser(profile);
        localStorage.setItem('cc_user', JSON.stringify(profile));
      } catch (error) {
        if (!active) return;

        localStorage.removeItem('cc_token');
        localStorage.removeItem('cc_user');

        setToken(null);
        setUser(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    }

    verifySession();

    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    localStorage.setItem('cc_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cc_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('cc_saved', JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    localStorage.setItem('cc_apps', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('cc_candidates', JSON.stringify(candidates));
  }, [candidates]);

  const login = (accessToken, profile) => {
    localStorage.setItem('cc_token', accessToken);
    localStorage.setItem('cc_user', JSON.stringify(profile));

    setToken(accessToken);
    setUser(profile);
  };

  const logout = () => {
    localStorage.removeItem('cc_token');
    localStorage.removeItem('cc_user');

    setToken(null);
    setUser(null);
  };

  const toggleSaved = (id) => {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const applyToJob = (job) => {
    setApplications((current) => [
      {
        id: Date.now(),
        title: job.title,
        company: job.company,
        date: new Date().toLocaleDateString('id-ID'),
        status: 'Diproses',
      },
      ...current,
    ]);
  };

  return (
    <C.Provider
      value={{
        user,
        setUser,
        token,
        login,
        logout,
        authLoading,
        jobs,
        setJobs,
        saved,
        toggleSaved,
        applications,
        setApplications,
        candidates,
        setCandidates,
        applyToJob,
      }}
    >
      {children}
    </C.Provider>
  );
}

export const useApp = () => useContext(C);
