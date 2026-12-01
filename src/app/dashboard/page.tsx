'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { useApp } from '@/hooks/useApp';
import { CreditCard, Wallet, History, Settings, Download, Trash2, FileText, Plus, Zap, Shield, Users, Crown, ChevronRight, CheckCircle, Zcn } from 'lucide-react';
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
                  <History className="h-5 w-5" />
                  Recent Transactions
                </h3>
                {creditWallet.transactions.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No transactions yet. Your first download will appear here.</p>
                ) : (
                  <div className="space-y-3">
                    {creditWallet.transactions.slice(0, 10).map((txn) => (
                      <div key={txn.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={cn('p-2 rounded-lg', txn.type === 'purchase' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600')}>
                            {txn.type === 'purchase' ? '+' : '-'} {txn.credits}
                          </div>
                          <div>
                            <p className="font-medium">{txn.description}</p>
                            <p className="text-xs text-muted-foreground">{new Date(txn.date).toLocaleString()}</p>
                          </div>
                        </div>
                        <span className={cn('font-medium', txn.type === 'purchase' ? 'text-emerald-600' : 'text-destructive')}>
                          {txn.type === 'purchase' ? '+' : '-'}₹{txn.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </TabsContent>
            
            <TabsContent value="profiles">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Saved Profiles</h2>
                <Button onClick={() => alert('Save current form as profile')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Save Current
                </Button>
              </div>
              
              {savedProfiles.length === 0 ? (
                <Card className="p-12 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Saved Profiles</h3>
                  <p className="text-muted-foreground mb-6">Save company/client details as profiles to auto-fill forms instantly.</p>
                  <Button variant="outline">Learn How</Button>
                </Card>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {savedProfiles.map(profile => (
                    <Card key={profile.id} className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{profile.name}</h3>
                          <p className="text-sm text-muted-foreground capitalize">{profile.type}</p>
                        </div>
                        <Badge variant="secondary">{profile.type}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-4">
                        Created: {new Date(profile.createdAt).toLocaleDateString()}
                      </p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => alert(`Load ${profile.name}`)}>
                          Load
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => alert(`Edit ${profile.name}`)}>
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => alert(`Delete ${profile.name}`)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="assets">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Logos, Signatures & Stamps</h2>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Upload Asset
                </Button>
              </div>
              
              <div className="grid gap-6 md:grid-cols-3">
                {['logo', 'signature', 'stamp'].map(type => {
                  const typeAssets = assets.filter(a => a.type === type);
                  return (
                    <Card key={type} className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold capitalize">{type}s</h3>
                        <Badge variant="secondary">{typeAssets.length}</Badge>
                      </div>
                      {typeAssets.length === 0 ? (
                        <div className="border-2 border-dashed rounded-lg p-8 text-center">
                          <p className="text-muted-foreground mb-4">No {type}s uploaded</p>
                          <Button variant="outline" size="sm" onClick={() => alert(`Upload ${type}`)}>
                            Upload {type.charAt(0).toUpperCase() + type.slice(1)}
                          </Button>
                        </div>
                      ) : (
                        <div className="grid gap-2 sm:grid-cols-2">
                          {typeAssets.map(asset => (
                            <div key={asset.id} className="relative aspect-square rounded-lg overflow-hidden border">
                              <img src={asset.url} alt={asset.name} className="h-full w-full object-cover" />
                              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <Button variant="ghost" size="icon" className="text-white" onClick={() => alert(`Use ${asset.name}`)}>
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
            
            <TabsContent value="history">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Generation History</h2>
                <p className="text-muted-foreground mb-6">Your bill generation history will appear here after you create and download bills.</p>
                <div className="text-center py-12">
                  <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No History Yet</h3>
                  <p className="text-muted-foreground mb-6">Start generating bills to see your history here.</p>
                  <Button asChild>
                    <Link href="/generator/fuel-bill">Create Your First Bill</Link>
                  </Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}