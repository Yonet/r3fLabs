import { create } from 'zustand';

interface ColorStore {
    selectedColor: string;
    setColor: ( color: string ) => void;
    opacity: number;
    setOpacity: ( opacity: number ) => void;
}

export const useColorStore = create( ( set ) => ( {
    selectedColor: '#ffffff',
    setColor: ( color ) => set( { selectedColor: color } ),
    opacity: 0.8,
    setOpacity: ( opacity ) => set( { opacity } )
} ) );
