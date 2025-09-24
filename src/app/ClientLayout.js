'use client';

import { useEffect, useState } from 'react';
import { AuthProvider } from '@/store/AuthContext';
import { CartProvider } from '@/store/CartContext';
import { ModalProvider } from '@/store/ModalContext';
import { ProductProvider } from '@/store/ProductContext';
import { ToastContainer } from 'react-toastify';
import { loadFastSpring } from '@/lib/fastspring';

const FASTSPRING_STOREFRONT = process.env.NEXT_PUBLIC_FASTSPRING_STOREFRONT;

export default function ClientLayout({ children }) {
    const [fastSpringLoaded, setFastSpringLoaded] = useState(false);

    useEffect(() => {

            loadFastSpring(FASTSPRING_STOREFRONT)
                .then(data => {
                    console.log('FastSpring successfully loaded:', data);
                    setFastSpringLoaded(true);
                })
                .catch(err => {
                    console.error('Error loading FastSpring:', err);
                });
    }, []);

    return (
        <AuthProvider>
            <CartProvider>
                <ModalProvider>
                    <ProductProvider>
                        {children}
                        <ToastContainer
                            position="top-right"
                            autoClose={3000}
                            hideProgressBar={false}
                            newestOnTop
                            closeOnClick
                            rtl={false}
                            pauseOnFocusLoss
                            draggable
                            pauseOnHover
                            theme="light"
                        />
                    </ProductProvider>
                </ModalProvider>
            </CartProvider>
        </AuthProvider>
    );
}