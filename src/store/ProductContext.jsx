'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { getRemoteConfigValue } from '@/lib/firebase/config';

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState({ all: [], featured: [], boosts: [], gems: [], stones: [], pass: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        let firebaseProducts = await getRemoteConfigValue('productCatalog');

        if (typeof firebaseProducts === 'string') {
          firebaseProducts = JSON.parse(firebaseProducts);
        }

        function processProducts() {
          if (!window.fastspringData || !window.fastspringData.groups) {
            return;
          }

          const fastspringData = window.fastspringData;

          const result = { all: [], featured: [], boosts: [], gems: [], stones: [], pass: [] };
          const processedIds = new Set();

          fastspringData.groups.forEach(group => {
            if (!group.items || !Array.isArray(group.items)) return;

            group.items.forEach(fsProduct => {
              const id = fsProduct.path;

              if (processedIds.has(id)) {
                return;
              }

              const firebaseProduct = firebaseProducts[id];

              if (!firebaseProduct || !firebaseProduct.available) return;

              processedIds.add(id);

              const finalProduct = {
                ...firebaseProduct,
                id: id,
                productPath: id,
                price: fsProduct.price,
                name: firebaseProduct.name || fsProduct.display,
                image: fsProduct.image,
              };

              result.all.push(finalProduct);

              const category = firebaseProduct.category?.toLowerCase();
              if (category === 'boosts') {
                result.boosts.push(finalProduct);
              } else if (category === 'gems') {
                result.gems.push(finalProduct);
              } else if (category === 'stones') {
                result.stones.push(finalProduct);
              } else if (category === 'pass') {
                result.pass.push(finalProduct);
              }
              if (firebaseProduct.featured) {
                result.featured.push(finalProduct);
              }
            });
          });

          setProducts(result);
          setLoading(false);

          window.removeEventListener('fastspring-ready', processProducts);
        }

        if (window.fastspringData) {
          processProducts();
        } else {
          window.addEventListener('fastspring-ready', processProducts);
        }
      } catch (err) {
        console.error("Error loading products:", err);
        setLoading(false);
      }
    }

    loadProducts();

    return () => {
      window.removeEventListener('fastspring-ready', () => {
        console.log('Removed fastspring-ready event listener');
      });
    };
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}