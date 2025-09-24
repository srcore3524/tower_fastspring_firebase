import { collection, doc, getDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from './config';

export async function checkUserExists(userId) {
  try {
    const docRef = doc(db, 'saves', userId);
    const docSnap = await getDoc(docRef);
    
    return docSnap.exists();
  } catch (error) {
    console.error('Error checking if user exists:', error);
    throw error;
  }
}

export async function fetchProducts() {
  try {
    const productsCollection = collection(db, 'products');
    const querySnapshot = await getDocs(productsCollection);
    
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    
    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

export async function fetchFeaturedProducts() {
  try {
    const productsCollection = collection(db, 'products');
    const featuredQuery = query(productsCollection, where('featured', '==', true));
    const querySnapshot = await getDocs(featuredQuery);
    
    const featuredProducts = [];
    querySnapshot.forEach((doc) => {
      featuredProducts.push({ id: doc.id, ...doc.data() });
    });
    
    return featuredProducts;
  } catch (error) {
    console.error('Error fetching featured products:', error);
    throw error;
  }
}

export async function fetchProductsByCategory(category) {
  try {
    const productsCollection = collection(db, 'products');
    const categoryQuery = query(productsCollection, where('category', '==', category));
    const querySnapshot = await getDocs(categoryQuery);
    
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    
    return products;
  } catch (error) {
    console.error(`Error fetching products by category ${category}:`, error);
    throw error;
  }
}