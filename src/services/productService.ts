import { Product } from '../types/supabase';
import { getSupabase, isSupabaseConnected, LocalDB } from './supabase';

export async function fetchProducts(): Promise<Product[]> {
  const supabase = getSupabase();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        // Cache to local storage as fallback
        LocalDB.saveProducts(data as Product[]);
        return data as Product[];
      }
      if (error) {
        console.warn('Supabase fetch error, using local data:', error.message);
      }
    } catch (err) {
      console.warn('Failed to query Supabase products:', err);
    }
  }

  return LocalDB.getProducts();
}

export async function fetchProductByCode(code: string): Promise<Product | null> {
  const cleanCode = code.trim().toUpperCase();
  const supabase = getSupabase();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .ilike('code', cleanCode)
        .maybeSingle();

      if (!error && data) {
        return data as Product;
      }
    } catch (err) {
      console.warn('Failed to fetch product by code from Supabase:', err);
    }
  }

  const local = LocalDB.getProducts().find(
    (p) => p.code.toUpperCase() === cleanCode || p.id === code
  );
  return local || null;
}

export async function uploadProductImage(file: File): Promise<string> {
  const supabase = getSupabase();

  if (supabase) {
    try {
      const fileExt = file.name.split('.').pop() || 'jpg';
      const fileName = `saree_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
      const filePath = `products/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('saree-images')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
        });

      if (!uploadError) {
        const { data } = supabase.storage.from('saree-images').getPublicUrl(filePath);
        if (data?.publicUrl) {
          return data.publicUrl;
        }
      } else {
        console.warn('Storage upload error:', uploadError.message);
      }
    } catch (err) {
      console.warn('Supabase upload exception:', err);
    }
  }

  // Fallback to in-browser Base64 Data URL so upload always succeeds even in demo/offline
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

export async function saveProduct(
  productData: Omit<Product, 'id' | 'created_at'> & { id?: string }
): Promise<Product> {
  const supabase = getSupabase();
  const id = productData.id || `prod-${productData.code.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now().toString(36)}`;
  const created_at = new Date().toISOString();

  const productToSave: Product = {
    ...productData,
    id,
    created_at,
  };

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .upsert({
          id: productToSave.id,
          code: productToSave.code.trim().toUpperCase(),
          name: productToSave.name.trim(),
          category: productToSave.category,
          price: productToSave.price,
          description: productToSave.description,
          fabric: productToSave.fabric,
          color: productToSave.color || '',
          weave: productToSave.weave || '',
          images: productToSave.images,
          thumbnail_url: productToSave.thumbnail_url,
          in_stock: productToSave.in_stock,
        })
        .select()
        .single();

      if (!error && data) {
        const products = LocalDB.getProducts();
        const updated = [data as Product, ...products.filter((p) => p.id !== data.id)];
        LocalDB.saveProducts(updated);
        return data as Product;
      }
      if (error) {
        console.warn('Supabase save product error:', error.message);
      }
    } catch (err) {
      console.warn('Supabase upsert product exception:', err);
    }
  }

  // Local Storage Save
  const current = LocalDB.getProducts();
  const existingIdx = current.findIndex((p) => p.id === id || p.code.toUpperCase() === productToSave.code.toUpperCase());
  let updatedList: Product[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = { ...current[existingIdx], ...productToSave };
  } else {
    updatedList = [productToSave, ...current];
  }
  LocalDB.saveProducts(updatedList);
  return productToSave;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const supabase = getSupabase();
  if (supabase) {
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) {
        console.warn('Supabase delete error:', error.message);
      }
    } catch (err) {
      console.warn('Supabase delete product exception:', err);
    }
  }

  const current = LocalDB.getProducts();
  const updated = current.filter((p) => p.id !== id);
  LocalDB.saveProducts(updated);
  return true;
}
