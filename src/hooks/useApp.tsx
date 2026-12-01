'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Template, CreditWallet, FormData, Asset, SavedProfile } from '@/types';
import { allTemplates, getTemplateBySlug } from '@/lib/template-registry';
import { getCreditWallet, saveCreditWallet, addCredits, useCredits, canDownload, isFirstDownload, markFirstDownloadUsed } from '@/lib/storage';

interface AppContextType {
  templates: Template[];
  currentTemplate: Template | null;
  setCurrentTemplate: (slug: string) => void;
  creditWallet: CreditWallet;
  refreshCreditWallet: () => void;
  purchaseCredits: (credits: number, amount: number, description: string, referenceId?: string) => void;
  consumeCredits: (template: Template) => boolean;
  checkDownloadPermission: (template: Template) => { allowed: boolean; reason?: string; cost: number };
  isFirstDownload: boolean;
  markFirstDownloadUsed: () => void;
  draftData: FormData;
  setDraftData: (data: FormData) => void;
  saveDraft: (templateSlug: string, data: FormData) => void;
  loadDraft: (templateSlug: string) => FormData | null;
  clearDraft: (templateSlug: string) => void;
  assets: Asset[];
  refreshAssets: () => void;
  savedProfiles: SavedProfile[];
  refreshProfiles: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentTemplate, setCurrentTemplateState] = useState<Template | null>(null);
  const [creditWallet, setCreditWallet] = useState<CreditWallet>({ balance: 0, freeCreditsUsed: false, transactions: [] });
  const [draftData, setDraftData] = useState<FormData>({});
  const [assets, setAssets] = useState<Asset[]>([]);
  const [savedProfiles, setSavedProfiles] = useState<SavedProfile[]>([]);
  const [firstDownloadChecked, setFirstDownloadChecked] = useState(false);

  const refreshCreditWallet = () => {
    const wallet = getCreditWallet();
    setCreditWallet(wallet);
  };

  const refreshAssets = () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('billgen_assets');
      setAssets(stored ? JSON.parse(stored) : []);
    }
  };

  const refreshProfiles = () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('billgen_saved_profiles');
      setSavedProfiles(stored ? JSON.parse(stored) : []);
    }
  };

  useEffect(() => {
    refreshCreditWallet();
    refreshAssets();
    refreshProfiles();
    setFirstDownloadChecked(true);
  }, []);

  const setCurrentTemplate = (slug: string) => {
    const template = getTemplateBySlug(slug);
    setCurrentTemplateState(template || null);
  };

  const purchaseCredits = (credits: number, amount: number, description: string, referenceId?: string) => {
    const wallet = addCredits(credits, amount, description, referenceId);
    setCreditWallet(wallet);
  };

  const consumeCredits = (template: Template): boolean => {
    const wallet = useCredits(template.creditCost, `Download ${template.name}`, template.id);
    if (wallet) {
      setCreditWallet(wallet);
      return true;
    }
    return false;
  };

  const checkDownloadPermission = (template: Template) => canDownload(template);

  const checkFirstDownload = (): boolean => {
    return isFirstDownload();
  };

  const markFirstDownloadUsedFn = () => {
    markFirstDownloadUsed();
  };

  const saveDraftFn = (templateSlug: string, data: FormData) => {
    if (typeof window !== 'undefined') {
      const key = `billgen_draft_${templateSlug}`;
      localStorage.setItem(key, JSON.stringify({ data, updatedAt: new Date().toISOString(), templateSlug }));
    }
  };

  const loadDraftFn = (templateSlug: string): FormData | null => {
    if (typeof window !== 'undefined') {
      const key = `billgen_draft_${templateSlug}`;
      const stored = localStorage.getItem(key);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.data || null;
      }
    }
    return null;
  };

  const clearDraftFn = (templateSlug: string) => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(`billgen_draft_${templateSlug}`);
    }
  };

  return (
    <AppContext.Provider value={{
      templates: allTemplates,
      currentTemplate,
      setCurrentTemplate,
      creditWallet,
      refreshCreditWallet,
      purchaseCredits,
      consumeCredits,
      checkDownloadPermission,
      isFirstDownload: checkFirstDownload(),
      markFirstDownloadUsed: markFirstDownloadUsedFn,
      draftData,
      setDraftData,
      saveDraft: saveDraftFn,
      loadDraft: loadDraftFn,
      clearDraft: clearDraftFn,
      assets,
      refreshAssets,
      savedProfiles,
      refreshProfiles,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}