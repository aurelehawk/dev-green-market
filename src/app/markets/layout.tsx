import NavBar from '@/components/common/NavBar';
import Footer from '@/components/common/Footer';
import { CartProvider } from '@/hooks/use-cart';

export default function MarketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen">
        <NavBar />
        <main className="flex-grow container mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
