import { create } from 'zustand';
import { fetchDogs as apiFetchDogs, fetchDogById, likeDog as apiLikeDog, fetchWebsiteSettings } from '../api/api';

const FAVORITES_KEY = 'dogon:favorites';

const getInitialFavorites = () => {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const useStore = create((set, get) => ({
  dogs: [],
  favorites: getInitialFavorites(),
  dogDetails: null,
  websiteSettings: null,
  loading: false,
  setDogs: (dogs) => set({ dogs }),
  setDogDetails: (dogDetails) => set({ dogDetails }),
  setWebsiteSettings: (websiteSettings) => set({ websiteSettings }),
  setLoading: (loading) => set({ loading }),
  loadDogs: async () => {
    set({ loading: true });
    try {
      const data = await apiFetchDogs();
      // if pagination, data.results may exist
      const list = data.results ? data.results : data;
      set({ dogs: list });
    } catch (err) {
      console.error('loadDogs error', err);
    } finally {
      set({ loading: false });
    }
  },
  loadDogDetails: async (id) => {
    set({ loading: true });
    try {
      const data = await fetchDogById(id);
      set({ dogDetails: data });
    } catch (err) {
      console.error('loadDogDetails error', err);
    } finally {
      set({ loading: false });
    }
  },
  loadWebsiteSettings: async () => {
    try {
      const data = await fetchWebsiteSettings();
      set({ websiteSettings: data });
    } catch (err) {
      console.error('loadWebsiteSettings error', err);
    }
  },
  likeDog: async (id) => {
    try {
      const data = await apiLikeDog(id);
      // Update the dog in the dogs list
      set((state) => ({
        dogs: state.dogs.map(dog => 
          dog.id === id ? { ...dog, likes: data.likes } : dog
        )
      }));
      // Update dog details if it's the current dog
      set((state) => {
        if (state.dogDetails && state.dogDetails.id === id) {
          return { dogDetails: { ...state.dogDetails, likes: data.likes } };
        }
        return {};
      });
    } catch (err) {
      console.error('likeDog error', err);
    }
  },
  addFavorite: (dog) => set((state) => {
    const exists = state.favorites.find((d) => d.id === dog.id);
    const next = exists ? state.favorites : [...state.favorites, dog];
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(next)); } catch (e) {}
    return { favorites: next };
  }),
  removeFavorite: (dogId) => set((state) => {
    const next = state.favorites.filter((dog) => dog.id !== dogId);
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(next)); } catch (e) {}
    return { favorites: next };
  }),
}));

export default useStore;