import fs from 'node:fs';
import path from 'node:path';

export interface CloudProfileRecord {
  profileKey: string;
  name: string;
  nim: string;
  ipk: number;
  completedCourses: number;
  capstoneDone: boolean;
  reputation: number;
  money: number;
  updatedAt: number;
  state: Record<string, unknown>;
}

export function sanitizeProfileKey(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24);
  return cleaned.length >= 3 ? cleaned : '';
}

export class ProfileStore {
  private profiles = new Map<string, CloudProfileRecord>();
  private persistPath: string | null;
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private writeInFlight = false;
  private writeQueued = false;

  constructor(persistPath: string | null = null) {
    this.persistPath = persistPath;
    if (persistPath) {
      this.loadFromFile();
    }
  }

  public get(rawKey: unknown): CloudProfileRecord | null {
    const key = sanitizeProfileKey(rawKey);
    if (!key) return null;
    return this.profiles.get(key) || null;
  }

  public save(
    rawKey: unknown,
    payload: {
      name?: unknown;
      nim?: unknown;
      ipk?: unknown;
      completedCourses?: unknown;
      capstoneDone?: unknown;
      reputation?: unknown;
      money?: unknown;
      state?: unknown;
    },
    persistMode: 'sync' | 'async' = 'sync',
  ): { ok: boolean; record?: CloudProfileRecord; error?: string } {
    const key = sanitizeProfileKey(rawKey);
    if (!key) return { ok: false, error: 'NIM / Kode Profil minimal 3 karakter huruf atau angka.' };
    if (!payload || typeof payload.state !== 'object' || payload.state === null || Array.isArray(payload.state)) {
      return { ok: false, error: 'Data profil tidak valid.' };
    }
    const serializedLen = JSON.stringify(payload.state).length;
    if (serializedLen > 48_000) {
      return { ok: false, error: 'Ukuran data profil melebihi batas 48KB.' };
    }
    const name = typeof payload.name === 'string' ? payload.name.trim().slice(0, 48) || 'Mahasiswa Polinema' : 'Mahasiswa Polinema';
    const nim = typeof payload.nim === 'string' ? payload.nim.trim().slice(0, 24) || key : key;
    const ipkNum = typeof payload.ipk === 'number' && Number.isFinite(payload.ipk) ? Math.max(0, Math.min(4, Number(payload.ipk.toFixed(2)))) : 0;
    const completedNum = typeof payload.completedCourses === 'number' && Number.isFinite(payload.completedCourses) ? Math.max(0, Math.min(24, Math.floor(payload.completedCourses))) : 0;
    const repNum = typeof payload.reputation === 'number' && Number.isFinite(payload.reputation) ? Math.max(0, Math.min(9999, Math.floor(payload.reputation))) : 0;
    const moneyNum = typeof payload.money === 'number' && Number.isFinite(payload.money) ? Math.max(0, Math.min(99_999_999, Math.floor(payload.money))) : 0;

    const rec: CloudProfileRecord = {
      profileKey: key,
      name,
      nim,
      ipk: ipkNum,
      completedCourses: completedNum,
      capstoneDone: !!payload.capstoneDone,
      reputation: repNum,
      money: moneyNum,
      updatedAt: Date.now(),
      state: payload.state as Record<string, unknown>,
    };
    this.profiles.set(key, rec);
    if (persistMode === 'async') this.scheduleSave();
    else this.saveToFile();
    return { ok: true, record: rec };
  }

  public getCohortSummary(): {
    totalSyncedStudents: number;
    avgIpk: number;
    graduatesCount: number;
    avgCompletedCourses: number;
  } {
    const all = Array.from(this.profiles.values());
    if (!all.length) {
      return { totalSyncedStudents: 0, avgIpk: 0, graduatesCount: 0, avgCompletedCourses: 0 };
    }
    const avgIpk = Number((all.reduce((s, r) => s + r.ipk, 0) / all.length).toFixed(2));
    const avgCompletedCourses = Number((all.reduce((s, r) => s + r.completedCourses, 0) / all.length).toFixed(1));
    const graduatesCount = all.filter((r) => r.capstoneDone).length;
    return { totalSyncedStudents: all.length, avgIpk, graduatesCount, avgCompletedCourses };
  }

  public scheduleSave(): void {
    if (!this.persistPath) return;
    if (this.saveTimer) return;
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      void this.saveToFileAsync();
    }, 800);
  }

  public async saveToFileAsync(): Promise<void> {
    if (!this.persistPath) return;
    if (this.writeInFlight) {
      this.writeQueued = true;
      return;
    }
    this.writeInFlight = true;
    try {
      await fs.promises.mkdir(path.dirname(this.persistPath), { recursive: true });
      const data = Object.fromEntries(this.profiles.entries());
      const tmp = `${this.persistPath}.tmp`;
      await fs.promises.writeFile(tmp, JSON.stringify(data), 'utf8');
      await fs.promises.rename(tmp, this.persistPath);
    } catch {
      // Ignore transient disk write errors
    } finally {
      this.writeInFlight = false;
      if (this.writeQueued) {
        this.writeQueued = false;
        void this.saveToFileAsync();
      }
    }
  }

  public flushSync(): void {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
      this.saveToFile();
    }
  }

  public saveToFile(): void {
    if (!this.persistPath) return;
    try {
      fs.mkdirSync(path.dirname(this.persistPath), { recursive: true });
      const data = Object.fromEntries(this.profiles.entries());
      const tmp = `${this.persistPath}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(data), 'utf8');
      fs.renameSync(tmp, this.persistPath);
    } catch {
      // Ignore transient disk write errors
    }
  }

  public loadFromFile(): void {
    if (!this.persistPath || !fs.existsSync(this.persistPath)) return;
    try {
      const raw = JSON.parse(fs.readFileSync(this.persistPath, 'utf8'));
      if (raw && typeof raw === 'object') {
        for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
          const sk = sanitizeProfileKey(k);
          if (sk && v && typeof v === 'object') {
            this.profiles.set(sk, v as CloudProfileRecord);
          }
        }
      }
    } catch {
      // Ignore corrupt snapshot on boot
    }
  }
}
