import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Loader2 } from 'lucide-react';
import { ActiveTab, PrintOrderConfig, PriceBreakdown } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickPrint } from './components/QuickPrint';
import { ServicesGrid } from './components/ServicesGrid';
import { PricingTable } from './components/PricingTable';
import { ContactLocation } from './components/ContactLocation';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

// Heavy, non-landing views are code-split so the home page loads fast on mobile
const OrderReceiptModal = lazy(() =>
  import('./components/OrderReceiptModal').then((m) => ({ default: m.OrderReceiptModal }))
);
const OrderTracking = lazy(() =>
  import('./components/OrderTracking').then((m) => ({ default: m.OrderTracking }))
);
const CustomServiceRequest = lazy(() =>
  import('./components/CustomServiceRequest').then((m) => ({ default: m.CustomServiceRequest }))
);
const ClearanceServicesView = lazy(() =>
  import('./components/ClearanceServicesView').then((m) => ({ default: m.ClearanceServicesView }))
);
const MediaGallery = lazy(() =>
  import('./components/MediaGallery').then((m) => ({ default: m.MediaGallery }))
);

const ViewFallback: React.FC = () => (
  <div className="flex flex-col items-center justify-center gap-3 py-24 text-slate-500" role="status" aria-live="polite">
    <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
    <span className="text-sm font-bold">جارٍ تحميل الصفحة…</span>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [trackingOrderId, setTrackingOrderId] = useState<string>('');
  const [receiptData, setReceiptData] = useState<{
    config: PrintOrderConfig;
    breakdown: PriceBreakdown;
  } | null>(null);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleShowReceipt = (config: PrintOrderConfig, breakdown: PriceBreakdown) => {
    setReceiptData({ config, breakdown });
  };

  const handleNavigateToTracking = (orderId: string) => {
    setTrackingOrderId(orderId);
    setActiveTab('track-order');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F9] text-slate-800 font-sans antialiased selection:bg-blue-600 selection:text-white" dir="rtl">

      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:right-2 focus:z-[60] focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm focus:font-bold"
      >
        تخطي إلى المحتوى الرئيسي
      </a>

      {/* Header Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1">

        {/* Render Views based on active tab */}
        {activeTab === 'home' && (
          <div>
            <Hero setActiveTab={setActiveTab} />
            <QuickPrint onShowReceipt={handleShowReceipt} />
            <ServicesGrid onQuickPrintClick={() => setActiveTab('quick-print')} />
            <PricingTable setActiveTab={setActiveTab} />
            <ContactLocation />
          </div>
        )}

        {activeTab === 'clearance-services' && (
          <div className="pt-6">
            <Suspense fallback={<ViewFallback />}>
              <ClearanceServicesView
                onOrderCreated={(orderId) => {
                  handleNavigateToTracking(orderId);
                }}
                setActiveTab={setActiveTab}
              />
            </Suspense>
          </div>
        )}

        {activeTab === 'quick-print' && (
          <div className="pt-6">
            <QuickPrint onShowReceipt={handleShowReceipt} />
            <PricingTable setActiveTab={setActiveTab} />
          </div>
        )}

        {activeTab === 'track-order' && (
          <div className="pt-6">
            <Suspense fallback={<ViewFallback />}>
              <OrderTracking
                initialOrderId={trackingOrderId}
                onNavigateToQuickPrint={() => setActiveTab('quick-print')}
                onNavigateToCustomRequest={() => setActiveTab('custom-request')}
              />
            </Suspense>
          </div>
        )}

        {activeTab === 'custom-request' && (
          <div className="pt-6">
            <Suspense fallback={<ViewFallback />}>
              <CustomServiceRequest
                onOrderCreated={(orderId) => {
                  handleNavigateToTracking(orderId);
                }}
                setActiveTab={setActiveTab}
              />
            </Suspense>
          </div>
        )}

        {activeTab === 'media-gallery' && (
          <div className="pt-6">
            <Suspense fallback={<ViewFallback />}>
              <MediaGallery
                setActiveTab={setActiveTab}
                onQuickPrintClick={() => setActiveTab('quick-print')}
                onCustomRequestClick={() => setActiveTab('custom-request')}
              />
            </Suspense>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="pt-6">
            <ServicesGrid onQuickPrintClick={() => setActiveTab('quick-print')} />
            <ContactLocation />
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="pt-6">
            <PricingTable setActiveTab={setActiveTab} />
            <QuickPrint onShowReceipt={handleShowReceipt} />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="pt-6">
            <ContactLocation />
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Printable Receipt Modal */}
      {receiptData && (
        <Suspense fallback={null}>
          <OrderReceiptModal
            config={receiptData.config}
            breakdown={receiptData.breakdown}
            onClose={() => setReceiptData(null)}
            onNavigateToTracking={handleNavigateToTracking}
          />
        </Suspense>
      )}

    </div>
  );
}
