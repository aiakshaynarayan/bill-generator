'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { useApp } from '@/hooks/useApp';
import { CreditCard, Wallet, History, Settings, Download, Trash2, FileText, Plus, Zap, Shield, Users, Crown, ChevronRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const { creditWallet, refreshCreditWallet, purchaseCredits, savedProfiles, refreshProfiles, assets, refreshAssets } = useApp();
  const [activeTab, setActiveTab] = useState<'wallet' | 'profiles' | 'assets' | 'history'>('wallet');
  
  const creditPacks = [
    { credits: 5, price: 60, perCredit: 12 },
    { credits: 20, price: 180, perCredit: 9, popular: true },
    { credits: 100, price: 800, perCredit: 8 },
    { credits: 500, price: 3500, perCredit: 7 },
  ];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Manage your credits, profiles, and billing history</p>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="wallet">
                <Wallet className="h-4 w-4 mr-2" />
                Credit Wallet
              </TabsTrigger>
              <TabsTrigger value="profiles">
                <FileText className="h-4 w-4 mr-2" />
                Saved Profiles
              </TabsTrigger>
              <TabsTrigger value="assets">
                <Shield className="h-4 w-4 mr-2" />
                Assets
              </TabsTrigger>
              <TabsTrigger value="history">
                <History className="h-4 w-4 mr-2" />
                History
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="wallet">
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Credit Balance</h2>
                    <Badge variant={creditWallet.balance > 0 ? 'success' : 'secondary'}>
                      {creditWallet.balance} Credits
                    </Badge>
                  </div>
                  <div className="text-4xl font-bold mb-2">
                    {creditWallet.freeCreditsUsed ? 'Free credit used' : '1 Free Credit Available'}
                  </div>
                  <p className="text-muted-foreground mb-6">
                    {creditWallet.freeCreditsUsed 
                      ? 'Your first free download has been used. Purchase credits to continue.' 
                      : 'Your first bill download is completely free! No signup required.'}
                  </p>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold">Buy Credit Packs</h3>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {creditPacks.map((pack) => (
                        <Card key={pack.credits} className={cn('p-4 text-center cursor-pointer transition-all hover:shadow-lg', pack.popular && 'border-primary ring-2 ring-primary relative')}>
                          {pack.popular && (
                            <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                              <Badge variant="default" className="text-xs">Best Value</Badge>
                            </div>
                          )}
                          <div className="text-2xl font-bold mb-1">{pack.credits}</div>
                          <div className="text-muted-foreground text-sm mb-2">Credits</div>
                          <div className="text-xl font-bold mb-1">₹{pack.price}</div>
                          <div className="text-sm text-muted-foreground mb-4">₹{pack.perCredit}/credit</div>
                          <Button 
                            variant={pack.popular ? 'default' : 'outline'} 
                            className="w-full"
                            onClick={() => purchaseCredits(pack.credits, pack.price, `Credit Pack - ${pack.credits} Credits`)}
                          >
                            Buy {pack.credits} Credits
                          </Button>
                        </Card>
                      ))}
                    </div>
                  </div>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    How Credits Work
                  </h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      1 credit = 1 bill download
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      Credits never expire
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      First download is free
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      No subscriptions
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      Bulk: 1 credit per bill in ZIP
                    </li>
                  </ul>
                </Card>
              </div>
              
              <Card className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
        
