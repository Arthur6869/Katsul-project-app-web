import React, { useState, useMemo } from 'react';
import { SearchHeader } from './SearchHeader';
import { HeroBanner } from './HeroBanner';
import { RestaurantInfo } from './RestaurantInfo';
import { CategoryTabs } from './CategoryTabs';
import { ProductCard } from './ProductCard';
import { CommandSheet } from './CommandSheet';
import { ChangeLocationModal } from './ChangeLocationModal';
import { getMenuByLocation, locations, type Location } from '../data/menuData';
import type { Product } from '../data/menuData';

/**
 * COMPONENTE: Página Principal do Cardápio
 * 
 * Agora recebe a localização selecionada e filtra os pratos
 */

interface CartItem extends Product {
  quantity: number;
  categoryName: string;
}

interface MenuPageProps {
  location: Location;
  onChangeLocation?: () => void;
  onBackToWelcome?: () => void;
}

export function MenuPage({ location, onChangeLocation, onBackToWelcome }: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<number>(1);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCommand, setShowCommand] = useState(false);
  const [showChangeLocation, setShowChangeLocation] = useState(false);

  // Obtém cardápio filtrado pela localização
  const locationMenu = useMemo(() => getMenuByLocation(location), [location]);
  
  // Informações da localização atual
  const locationInfo = locations.find(loc => loc.id === location);

  const addToCart = (product: Product, categoryName: string) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      return [...prevCart, { ...product, quantity: 1, categoryName }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productId);
      
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      
      return prevCart.filter(item => item.id !== productId);
    });
  };

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) {
      return locationMenu;
    }

    const query = searchQuery.toLowerCase();
    
    return locationMenu
      .map(category => ({
        ...category,
        products: category.products.filter(
          product =>
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        )
      }))
      .filter(category => category.products.length > 0);
  }, [searchQuery, locationMenu]);

  const activeCategoryData = useMemo(() => {
    if (searchQuery.trim()) {
      return filteredData;
    }
    
    return locationMenu.filter(cat => cat.id === activeCategory);
  }, [activeCategory, searchQuery, filteredData, locationMenu]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <SearchHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartItemCount={totalItems}
        onCommandClick={() => setShowCommand(true)}
        onChangeLocation={() => setShowChangeLocation(true)}
        locationName={locationInfo?.name}
        onBackToWelcome={onBackToWelcome}
      />

      <HeroBanner />

      <RestaurantInfo 
        locationName={locationInfo?.name || ''}
      />

      <CategoryTabs
        categories={locationMenu}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchActive={!!searchQuery.trim()}
      />

      <main className="pb-8">
        <div className="max-w-4xl mx-auto px-4">
          {activeCategoryData.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#6B7280]">
                Nenhum produto encontrado para "{searchQuery}"
              </p>
            </div>
          ) : (
            activeCategoryData.map(category => (
              <section key={category.id} className="mb-8">
                <h2 className="mb-4 text-[#111827] px-1">
                  {category.name} {category.subtitle && (
                    <span className="text-[#6B7280]">{category.subtitle}</span>
                  )}
                </h2>

                <div className="space-y-3">
                  {category.products.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={() => addToCart(product, category.name)}
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </main>

      {showCommand && (
        <CommandSheet
          cart={cart}
          location={location}
          onClose={() => setShowCommand(false)}
          onAddItem={(productId) => {
            const item = cart.find(i => i.id === productId);
            if (item) {
              addToCart(item, item.categoryName);
            }
          }}
          onRemoveItem={removeFromCart}
        />
      )}

      {showChangeLocation && onChangeLocation && (
        <ChangeLocationModal
          currentLocation={locationInfo?.name || ''}
          cartItemCount={totalItems}
          onConfirm={() => {
            setShowChangeLocation(false);
            onChangeLocation();
          }}
          onCancel={() => setShowChangeLocation(false)}
        />
      )}
    </div>
  );
}