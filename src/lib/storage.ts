import { FormData, CreditWallet, CreditTransaction, SavedProfile, Asset, Template } from '@/types';

const STORAGE_KEYS = {
  DRAFT_PREFIX: 'billgen_draft_',
  CREDIT_WALLET: 'billgen_credit_wallet',
  SAVED_PROFILES: 'billgen_saved_profiles',
  ASSETS: 'billgen_assets',
  SETTINGS: 'billgen_settings',
  RECENT_TEMPLATES: 'billgen_recent_templates',
  FIRST_DOWNLOAD: 'billgen_first_download',
};

export function getDraftKey(templateSlug: string): string {
  return `${STORAGE_KEYS.DRAFT_PREFIX}${templateSlug}`;
}

export function saveDraft(templateSlug: string, data: FormData): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getDraftKey(templateSlug);
    localStorage.setItem(key, JSON.stringify({
      data,
      updatedAt: new Date().toISOString(),
      templateSlug,
    }));
  } catch (e) {
    console.error('Failed to save draft:', e);
  }
}

export function loadDraft(templateSlug: string): FormData | null {
  if (typeof window === 'undefined') return null;
  try {
    const key = getDraftKey(templateSlug);
    const stored = localStorage.getItem(key);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.data || null;
    }
    return null;
  } catch (e) {
    console.error('Failed to load draft:', e);
    return null;
  }
}

export function clearDraft(templateSlug: string): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(getDraftKey(templateSlug));
}

export function getCreditWallet(): CreditWallet {
  if (typeof window === 'undefined') {
    return { balance: 0, freeCreditsUsed: false, transactions: [] };
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.CREDIT_WALLET);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load credit wallet:', e);
  }
  return { balance: 0, freeCreditsUsed: false, transactions: [] };
}

export function saveCreditWallet(wallet: CreditWallet): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.CREDIT_WALLET, JSON.stringify(wallet));
  } catch (e) {
    console.error('Failed to save credit wallet:', e);
  }
}

export function addCredits(credits: number, amount: number, description: string, referenceId?: string): CreditWallet {
  const wallet = getCreditWallet();
  const transaction: CreditTransaction = {
    id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: 'purchase',
    amount,
    credits,
    description,
    date: new Date().toISOString(),
    referenceId,
  };
  wallet.balance += credits;
  wallet.transactions.unshift(transaction);
  saveCreditWallet(wallet);
  return wallet;
}

export function useCredits(credits: number, description: string, templateId?: string): CreditWallet | null {
  const wallet = getCreditWallet();
  const freeCreditAvailable = !wallet.freeCreditsUsed && wallet.balance === 0;
  
  if (freeCreditAvailable) {
    wallet.freeCreditsUsed = true;
    const transaction: CreditTransaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'usage',
      amount: 0,
      credits: 1,
      description: `Free first download: ${description}`,
      date: new Date().toISOString(),
      referenceId: templateId,
    };
    wallet.transactions.unshift(transaction);
    saveCreditWallet(wallet);
    return wallet;
  }
  
  if (wallet.balance >= credits) {
    wallet.balance -= credits;
    const transaction: CreditTransaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'usage',
      amount: 0,
      credits,
      description,
      date: new Date().toISOString(),
      referenceId: templateId,
    };
    wallet.transactions.unshift(transaction);
    saveCreditWallet(wallet);
    return wallet;
  }
  
  return null;
}

export function canDownload(template: Template): { allowed: boolean; reason?: string; cost: number } {
  const wallet = getCreditWallet();
  const freeCreditAvailable = !wallet.freeCreditsUsed && wallet.balance === 0;
  
  if (freeCreditAvailable) {
    return { allowed: true, cost: 0 };
  }
  
  if (wallet.balance >= template.creditCost) {
    return { allowed: true, cost: template.creditCost };
  }
  
  return { 
    allowed: false, 
    reason: `Insufficient credits. Need ${template.creditCost} credit(s), have ${wallet.balance}.`,
    cost: template.creditCost 
  };
}

export function isFirstDownload(): boolean {
  if (typeof window === 'undefined') return true;
  return !localStorage.getItem(STORAGE_KEYS.FIRST_DOWNLOAD);
}

export function markFirstDownloadUsed(): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.FIRST_DOWNLOAD, 'true');
}

export function getSavedProfiles(): SavedProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SAVED_PROFILES);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('Failed to load saved profiles:', e);
    return [];
  }
}

export function saveProfile(profile: Omit<SavedProfile, 'id' | 'createdAt' | 'updatedAt'>): SavedProfile {
  const profiles = getSavedProfiles();
  const newProfile: SavedProfile = {
    ...profile,
    id: `profile_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  profiles.unshift(newProfile);
  localStorage.setItem(STORAGE_KEYS.SAVED_PROFILES, JSON.stringify(profiles));
  return newProfile;
}

export function updateProfile(id: string, data: Partial<SavedProfile>): SavedProfile | null {
  const profiles = getSavedProfiles();
  const index = profiles.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  profiles[index] = {
    ...profiles[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.SAVED_PROFILES, JSON.stringify(profiles));
  return profiles[index];
}

export function deleteProfile(id: string): void {
  const profiles = getSavedProfiles().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEYS.SAVED_PROFILES, JSON.stringify(profiles));
}

export function getAssets(): Asset[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ASSETS);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('Failed to load assets:', e);
    return [];
  }
}

export function saveAsset(asset: Omit<Asset, 'id' | 'createdAt'>): Asset {
  const assets = getAssets();
  const newAsset: Asset = {
    ...asset,
    id: `asset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  };
  assets.unshift(newAsset);
  localStorage.setItem(STORAGE_KEYS.ASSETS, JSON.stringify(assets));
  return newAsset;
}

export function deleteAsset(id: string): void {
  const assets = getAssets().filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEYS.ASSETS, JSON.stringify(assets));
}

export function getRecentTemplates(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.RECENT_TEMPLATES);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

export function addRecentTemplate(templateSlug: string): void {
  if (typeof window === 'undefined') return;
  const recent = getRecentTemplates();
  const filtered = recent.filter(t => t !== templateSlug);
  filtered.unshift(templateSlug);
  localStorage.setItem(STORAGE_KEYS.RECENT_TEMPLATES, JSON.stringify(filtered.slice(0, 10)));
}

export function getSettings(): Record<string, any> {
  if (typeof window === 'undefined') return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return stored ? JSON.parse(stored) : {};
  } catch (e) {
    return {};
  }
}

export function saveSettings(settings: Record<string, any>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

export function exportAllData(): string {
  return JSON.stringify({
    drafts: Object.keys(localStorage).filter(k => k.startsWith(STORAGE_KEYS.DRAFT_PREFIX)),
    creditWallet: getCreditWallet(),
    savedProfiles: getSavedProfiles(),
    assets: getAssets(),
    settings: getSettings(),
    recentTemplates: getRecentTemplates(),
  }, null, 2);
}

export function importAllData(jsonString: string): void {
  try {
    const data = JSON.parse(jsonString);
    if (data.creditWallet) saveCreditWallet(data.creditWallet);
    if (data.savedProfiles) localStorage.setItem(STORAGE_KEYS.SAVED_PROFILES, JSON.stringify(data.savedProfiles));
    if (data.assets) localStorage.setItem(STORAGE_KEYS.ASSETS, JSON.stringify(data.assets));
    if (data.settings) localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
    if (data.recentTemplates) localStorage.setItem(STORAGE_KEYS.RECENT_TEMPLATES, JSON.stringify(data.recentTemplates));
  } catch (e) {
    console.error('Failed to import data:', e);
    throw new Error('Invalid backup file');
  }
}