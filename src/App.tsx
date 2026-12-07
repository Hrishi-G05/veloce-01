import { useEffect, useRef, useState } from 'react';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { Configurator } from './components/Configurator';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MaterialsSection } from './components/MaterialsSection';
import { ShippingStrip } from './components/ShippingStrip';
import { SizeGuideSection } from './components/SizeGuideSection';
import { Toast, type ToastData } from './components/Toast';
import { COLORWAYS, type Colorway, type SizeOption } from './data/veloce';

export function App() {
  const [activeColorway, setActiveColorway] = useState<Colorway>(COLORWAYS[0]);
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [toastInfo, setToastInfo] = useState<Omit<ToastData, 'bagCount'> | null>(
    null
  );
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const toastSeqRef = useRef(0);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const clearToastTimer = () => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearToastTimer();
  }, []);

  const handleDismissToast = () => {
    clearToastTimer();
    setToastVisible(false);
  };

  const handleAddToBag = (colorway: Colorway, size: SizeOption) => {
    if (!size.inStock) return;

    const itemKey = `${colorway.id}-${size.uk}`;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          colorwayName: colorway.name,
          sku: colorway.sku,
          image: colorway.image,
          ukSize: size.uk,
          euSize: size.eu,
          price: colorway.price,
          quantity: 1,
        },
      ];
    });

    toastSeqRef.current += 1;
    setToastInfo({
      id: toastSeqRef.current,
      colorwayName: colorway.name,
      sku: colorway.sku,
      ukSize: size.uk,
      euSize: size.eu,
    });
    setToastVisible(true);

    clearToastTimer();
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
      toastTimerRef.current = null;
    }, 4500);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const activeToast: ToastData | null =
    toastVisible && toastInfo ? { ...toastInfo, bagCount } : null;

  return (
    <div className="app-shell">
      <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        <Hero
          activeColorway={activeColorway}
          onSelectColorway={setActiveColorway}
        />
        <Configurator
          activeColorway={activeColorway}
          onSelectColorway={setActiveColorway}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          onAddToBag={handleAddToBag}
        />
        <MaterialsSection activeColorway={activeColorway} />
        <SizeGuideSection
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
        />
        <ShippingStrip />
      </main>

      <Footer />

      <Toast
        toast={activeToast}
        onDismiss={handleDismissToast}
        onViewBag={() => {
          handleDismissToast();
          setBagOpen(true);
        }}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}

export default App;
