
import { supabase } from '../lib/supabaseClient';
import { Car } from '../types';

export const getCars = async (): Promise<Car[]> => {
    const { data, error } = await supabase
        .from('cars')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching cars:', error);
        return [];
    }

    return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        imageUrl: item.image_url,
        price: item.price,
        year: item.year,
        mileage: item.mileage,
        description: item.description || ''
    }));
};

export const addCar = async (car: Omit<Car, 'id'>): Promise<Car | null> => {
    const dbCar = {
        name: car.name,
        image_url: car.imageUrl,
        price: car.price,
        year: car.year,
        mileage: car.mileage,
        description: car.description
    };

    const { data, error } = await supabase
        .from('cars')
        .insert([dbCar])
        .select()
        .single();

    if (error) {
        console.error('Error adding car:', error);
        return null;
    }

    return {
        id: data.id,
        name: data.name,
        imageUrl: data.image_url,
        price: data.price,
        year: data.year,
        mileage: data.mileage,
        description: data.description || ''
    };
};

export const deleteCar = async (id: string): Promise<boolean> => {
    const { error } = await supabase
        .from('cars')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting car:', error);
        return false;
    }
    return true;
};

export const uploadCarImage = async (file: File): Promise<string | null> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
        .from('car-images')
        .upload(filePath, file);

    if (uploadError) {
        console.error('Error uploading image:', uploadError);
        return null;
    }

    const { data } = supabase.storage
        .from('car-images')
        .getPublicUrl(filePath);

    return data.publicUrl;
};
