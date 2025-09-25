
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Product, TeamMember, Testimonial } from '../types';
import { initialData } from '../data/mockData';

interface AdminContextType {
  isAuthenticated: boolean;
  login: (pass: string) => boolean;
  logout: () => void;
  products: Product[];
  teamMembers: TeamMember[];
  testimonials: Testimonial[];
  updateProduct: (product: Product) => void;
  addProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateTeamMember: (member: TeamMember) => void;
  addTeamMember: (member: TeamMember) => void;
  deleteTeamMember: (id: string) => void;
  updateTestimonial: (testimonial: Testimonial) => void;
  addTestimonial: (testimonial: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    // Load initial data on mount
    setProducts(initialData.dresses.concat(initialData.suits));
    setTeamMembers(initialData.stylists.concat(initialData.tailors));
    setTestimonials(initialData.testimonials);
  }, []);

  const login = (password: string): boolean => {
    if (password === '2806') { // Hardcoded password
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };
  
  // Product Management
  const updateProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };
  const addProduct = (newProduct: Product) => {
    setProducts([...products, newProduct]);
  };
  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Team Management
  const updateTeamMember = (updatedMember: TeamMember) => {
    setTeamMembers(teamMembers.map(m => m.id === updatedMember.id ? updatedMember : m));
  };
  const addTeamMember = (newMember: TeamMember) => {
    setTeamMembers([...teamMembers, newMember]);
  };
  const deleteTeamMember = (id: string) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
  };

  // Testimonial Management
  const updateTestimonial = (updatedTestimonial: Testimonial) => {
    setTestimonials(testimonials.map(t => t.id === updatedTestimonial.id ? updatedTestimonial : t));
  };
  const addTestimonial = (newTestimonial: Testimonial) => {
    setTestimonials([...testimonials, newTestimonial]);
  };
  const deleteTestimonial = (id: string) => {
    setTestimonials(testimonials.filter(t => t.id !== id));
  };

  const value = {
    isAuthenticated,
    login,
    logout,
    products,
    teamMembers,
    testimonials,
    updateProduct,
    addProduct,
    deleteProduct,
    updateTeamMember,
    addTeamMember,
    deleteTeamMember,
    updateTestimonial,
    addTestimonial,
    deleteTestimonial,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};

export const useAdminContext = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdminContext must be used within an AdminProvider');
  }
  return context;
};
