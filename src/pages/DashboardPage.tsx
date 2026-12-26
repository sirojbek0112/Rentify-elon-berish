import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  Calendar,
  Heart,
  MessageSquare,
  Send,
  Trash2,
  Truck,
} from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { formatUZS } from '../i18n/translations';
import { ListingCard } from '../components/marketplace/ListingCard';

type DashTab = 'bookings' | 'favorites' | 'messages' | 'exchange' | 'express' | 'saved';

export function DashboardPage() {
  const {
    signedInName,
    userRole,
    setUserRole,
    bookings,
    updateBookingStatus,
    favorites,
    listings,
    threads,
    sendMessage,
    exchanges,
    addExchange,
    deliveries,
    savedSearches,
    removeSavedSearch,
    setSearchFilters,
    navigate,
  } = useApp();

  const [activeTab, setActiveTab] = useState<DashTab>('bookings');
  const [activeThreadId, setActiveThreadId] = useState(threads[0]?.id || '');
  const [draftMsg, setDraftMsg] = useState('');

  // Exchange creator
  const [offeredAsset, setOfferedAsset] = useState('');
  const [requestedAsset, setRequestedAsset] = useState('');

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];
  const favListings = listings.filter((l) => favorites.includes(l.id));
  const totalVolume = bookings
    .filter((b) => b.status !== 'cancelled' && b.status !== 'rejected')
    .reduce((sum, b) => sum + b.totalUZS, 0);

  const revenueBars = [
    { month: 'Jul', val: 42 },
    { month: 'Aug', val: 65 },
    { month: 'Sep', val: 58 },
    { month: 'Oct', val: 78 },
    { month: 'Nov', val: 69 },
    { month: 'Dec', val: 92 },
  ];

  const handleSendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !draftMsg.trim()) return;
    sendMessage(activeThread.id, draftMsg);
    setDraftMsg('');
  };

  const handleAddExchange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offeredAsset.trim() || !requestedAsset.trim()) return;
    addExchange({
      offeredAsset,
      requestedAsset,
      partnerName: signedInName || 'Member',
      city: 'Tashkent',
      period: 'Flexible Jan 2027',
      valueDiffUZS: 0,
    });
    setOfferedAsset('');
    setRequestedAsset('');
  };

  const tabs: { id: DashTab; label: string; Icon: typeof Calendar }[] = [
    { id: 'bookings', label: 'Bookings', Icon: Calendar },
    { id: 'favorites', label: 'Favorites', Icon: Heart },
    { id: 'messages', label: 'Messages', Icon: MessageSquare },
    { id: 'exchange', label: 'Exchange', Icon: ArrowLeftRight },
    { id: 'express', label: 'Express', Icon: Truck },
    { id: 'saved', label: 'Saved Searches', Icon: Bookmark },
  ];

  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
              {userRole === 'owner' ? 'Owner workspace' : 'Renter workspace'} · Sandbox
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#101828] dark:text-white mt-1">
              {signedInName || 'Workspace'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]">
              {(['renter', 'owner'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setUserRole(r)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                    userRole === r
                      ? 'bg-[#477BFF] text-white'
                      : 'text-[#667085] dark:text-slate-300'
                  }`}
                >
                  {r} mode
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => navigate('add-listing')}
              className="h-9 px-4 rounded-xl bg-[#101828] dark:bg-white text-white dark:text-[#101828] text-xs font-medium"
            >
              + List Asset
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 py-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="p-5 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]">
            <div className="text-xs text-[#667085] dark:text-slate-400">Active bookings</div>
            <div className="font-mono text-2xl font-medium text-[#101828] dark:text-white tabular-nums mt-1">
              {bookings.length}
            </div>
          </div>
          <div className="p-5 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]">
            <div className="text-xs text-[#667085] dark:text-slate-400">Sandbox booking value</div>
            <div className="font-mono text-xl font-medium text-[#477BFF] tabular-nums mt-1 truncate">
              {formatUZS(totalVolume)}
            </div>
          </div>
          <div className="p-5 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]">
            <div className="text-xs text-[#667085] dark:text-slate-400">Saved assets</div>
            <div className="font-mono text-2xl font-medium text-[#101828] dark:text-white tabular-nums mt-1">
              {favorites.length}
            </div>
          </div>
          <div className="p-5 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]">
            <div className="text-xs text-[#667085] dark:text-slate-400">Exchange proposals</div>
            <div className="font-mono text-2xl font-medium text-[#D6B36A] tabular-nums mt-1">
              {exchanges.length}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-6">
          {tabs.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#101828] dark:bg-[#477BFF] text-white'
                    : 'bg-white dark:bg-[#141C2B] text-[#667085] dark:text-slate-300 border border-[#101828]/[0.08] dark:border-white/[0.08]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'bookings' && (
          <div className="space-y-8">
            <div className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[680px]">
                <thead className="border-b border-[#101828]/[0.08] dark:border-white/[0.08] text-xs text-[#667085] uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Reference</th>
                    <th className="px-5 py-3.5 font-medium">Asset</th>
                    <th className="px-5 py-3.5 font-medium">Window</th>
                    <th className="px-5 py-3.5 font-medium text-right">Total</th>
                    <th className="px-5 py-3.5 font-medium">Status</th>
                    <th className="px-5 py-3.5 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#101828]/[0.06] dark:divide-white/[0.06]">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-[#F7F8FA]/60 dark:hover:bg-white/[0.02]">
                      <td className="px-5 py-4 font-mono text-xs text-[#101828] dark:text-white">
                        {b.id}
                      </td>
                      <td className="px-5 py-4 font-medium text-[#101828] dark:text-slate-100">
                        <button
                          type="button"
                          onClick={() => navigate('listing', b.listingId)}
                          className="hover:text-[#477BFF] text-left"
                        >
                          {b.listingTitle}
                        </button>
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-[#667085] tabular-nums">
                        {b.startDate} → {b.endDate}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-right tabular-nums text-[#101828] dark:text-white">
                        {formatUZS(b.totalUZS)}
                      </td>
                      <td className="px-5 py-4 text-xs capitalize font-medium text-[#477BFF]">
                        {b.status}
                      </td>
                      <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                        {b.status === 'pending' && userRole === 'owner' && (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, 'confirmed')}
                            className="text-xs font-medium text-[#477BFF] hover:underline"
                          >
                            Accept
                          </button>
                        )}
                        {b.status !== 'cancelled' && b.status !== 'completed' && (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, 'cancelled')}
                            className="text-xs font-medium text-[#667085] hover:text-red-500"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {userRole === 'owner' && (
              <div className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-base font-semibold text-[#101828] dark:text-white">
                      Illustrative monthly occupancy index
                    </h3>
                    <p className="text-xs text-[#667085]">Sandbox visualization for owner layout preview</p>
                  </div>
                </div>
                <div className="grid grid-cols-6 gap-4 items-end h-36">
                  {revenueBars.map((bar) => (
                    <div key={bar.month} className="flex flex-col items-center gap-2 h-full justify-end">
                      <div
                        style={{ height: `${bar.val}%` }}
                        className="w-full max-w-[48px] rounded-t-lg bg-[#477BFF]/85 hover:bg-[#D6B36A] transition-colors"
                      />
                      <span className="text-[11px] font-mono text-[#667085]">{bar.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'favorites' && (
          favListings.length === 0 ? (
            <div className="py-16 text-center rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] text-sm text-[#667085]">
              No saved listings yet. Tap the heart icon on any asset to save it here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {favListings.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          )
        )}

        {activeTab === 'messages' && activeThread && (
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] min-h-[420px]">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#101828]/[0.08] dark:border-white/[0.08] divide-y divide-[#101828]/[0.06] dark:divide-white/[0.06]">
              {threads.map((thr) => (
                <button
                  key={thr.id}
                  type="button"
                  onClick={() => setActiveThreadId(thr.id)}
                  className={`w-full p-4 text-left transition-colors ${
                    thr.id === activeThread.id ? 'bg-[#477BFF]/[0.08]' : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#101828] dark:text-white">
                      {thr.participantName}
                    </span>
                    <span className="text-[10px] font-mono text-[#667085]">{thr.participantRole}</span>
                  </div>
                  <div className="text-xs text-[#667085] truncate mt-0.5">{thr.listingTitle}</div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 flex flex-col">
              <div className="p-4 border-b border-[#101828]/[0.08] dark:border-white/[0.08] text-sm font-medium text-[#101828] dark:text-white">
                {activeThread.participantName} ·{' '}
                <span className="text-[#667085] font-normal text-xs">{activeThread.listingTitle}</span>
              </div>
              <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[300px]">
                {activeThread.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.sender === 'me' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                        m.sender === 'me'
                          ? 'bg-[#477BFF] text-white'
                          : 'bg-[#F7F8FA] dark:bg-[#192438] text-[#101828] dark:text-slate-100'
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[10px] font-mono text-[#667085] mt-1">{m.timestamp}</span>
                  </div>
                ))}
              </div>
              <form
                onSubmit={handleSendMsg}
                className="p-3 border-t border-[#101828]/[0.08] dark:border-white/[0.08] flex gap-2"
              >
                <input
                  type="text"
                  value={draftMsg}
                  onChange={(e) => setDraftMsg(e.target.value)}
                  placeholder="Write a message..."
                  className="flex-1 h-10 px-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] text-sm text-[#101828] dark:text-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-xl bg-[#477BFF] text-white text-xs font-medium inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'exchange' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddExchange}
              className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] p-5 grid grid-cols-1 md:grid-cols-3 gap-3 items-center"
            >
              <input
                type="text"
                value={offeredAsset}
                onChange={(e) => setOfferedAsset(e.target.value)}
                placeholder="Asset you offer (e.g. Studio light kit)"
                className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] text-xs text-[#101828] dark:text-white border border-[#101828]/[0.08] dark:border-white/[0.08]"
              />
              <input
                type="text"
                value={requestedAsset}
                onChange={(e) => setRequestedAsset(e.target.value)}
                placeholder="Asset you request (e.g. Weekend EV)"
                className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] text-xs text-[#101828] dark:text-white border border-[#101828]/[0.08] dark:border-white/[0.08]"
              />
              <button
                type="submit"
                className="h-10 rounded-xl bg-[#477BFF] text-white text-xs font-medium"
              >
                Post exchange proposal
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {exchanges.map((ex) => (
                <div
                  key={ex.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] space-y-3"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#D6B36A]">{ex.id}</span>
                    <span className="text-[#667085]">{ex.status}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#101828] dark:text-white">
                    {ex.offeredAsset}
                  </div>
                  <div className="text-xs text-[#667085]">⇄ {ex.requestedAsset}</div>
                  <div className="text-[11px] text-[#667085] pt-2 border-t border-[#101828]/[0.06] dark:border-white/[0.06]">
                    {ex.partnerName} · {ex.city} · {ex.period}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'express' && (
          <div className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] p-6 space-y-4">
            <div className="text-xs text-[#667085]">
              Sandbox delivery schedule — live GPS courier telemetry requires connecting a delivery provider integration.
            </div>
            {deliveries.map((d) => (
              <div
                key={d.id}
                className="p-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="font-mono text-xs text-[#477BFF]">
                    {d.id} · Booking {d.bookingId}
                  </div>
                  <div className="text-sm font-semibold text-[#101828] dark:text-white mt-0.5">
                    {d.itemTitle}
                  </div>
                  <div className="text-xs text-[#667085]">{d.route} · {d.scheduledWindow}</div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-xs font-medium text-[#D6B36A]">{d.status}</div>
                  <div className="font-mono text-xs text-[#667085] tabular-nums">{formatUZS(d.feeUZS)}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedSearches.map((s) => (
              <div
                key={s.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-sm font-semibold text-[#101828] dark:text-white">{s.label}</div>
                  <div className="text-xs text-[#667085] mt-0.5">
                    {s.city} · {s.category} · Saved {s.createdAt}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchFilters({ query: s.query, city: s.city, category: s.category });
                      navigate('explore');
                    }}
                    className="text-xs font-medium text-[#477BFF]"
                  >
                    Run
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSavedSearch(s.id)}
                    aria-label="Delete saved search"
                    className="text-[#667085] hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
