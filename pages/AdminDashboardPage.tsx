import React, { useState } from 'react';
import { useAdminContext } from '../contexts/AdminContext';
import { useAppContext } from '../hooks/useAppContext';
import { Product, TeamMember, Testimonial } from '../types';
import Modal from '../components/Modal';

type ManageableItem = Product | TeamMember | Testimonial;
type ItemType = 'product' | 'team' | 'testimonial';

const AdminDashboardPage: React.FC = () => {
    const { products, teamMembers, testimonials, addProduct, updateProduct, deleteProduct, addTeamMember, updateTeamMember, deleteTeamMember, addTestimonial, updateTestimonial, deleteTestimonial } = useAdminContext();
    const { t } = useAppContext();
    const [modalOpen, setModalOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState<ManageableItem | null>(null);
    const [itemType, setItemType] = useState<ItemType | null>(null);

    const handleEdit = (item: ManageableItem, type: ItemType) => {
        setCurrentItem(JSON.parse(JSON.stringify(item))); // Deep copy to avoid state mutation issues
        setItemType(type);
        setModalOpen(true);
    };

    const handleAddNew = (type: ItemType) => {
        let newItem: ManageableItem;
        if (type === 'product') {
            newItem = { id: `new-${Date.now()}`, type: 'dress', name: { uz: '', ru: '' }, description: { uz: '', ru: '' }, images: [], price: '' };
        } else if (type === 'team') {
            newItem = { id: `new-${Date.now()}`, role: 'stylist', name: '', experience: 0, imageUrl: '', bio: { uz: '', ru: '' } };
        } else {
            newItem = { id: `new-${Date.now()}`, author: '', text: { uz: '', ru: '' }, likes: 0 };
        }
        setCurrentItem(newItem);
        setItemType(type);
        setModalOpen(true);
    };

    const handleSave = (item: ManageableItem) => {
        const isNew = item.id.startsWith('new-');
        if (itemType === 'product') {
            isNew ? addProduct(item as Product) : updateProduct(item as Product);
        } else if (itemType === 'team') {
            isNew ? addTeamMember(item as TeamMember) : updateTeamMember(item as TeamMember);
        } else if (itemType === 'testimonial') {
            isNew ? addTestimonial(item as Testimonial) : updateTestimonial(item as Testimonial);
        }
        setModalOpen(false);
        setCurrentItem(null);
    };

    const handleDelete = (id: string, type: ItemType) => {
        if(window.confirm('Are you sure you want to delete this item?')) {
            if (type === 'product') deleteProduct(id);
            if (type === 'team') deleteTeamMember(id);
            if (type === 'testimonial') deleteTestimonial(id);
        }
    }
    
    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold text-center mb-8">{t('adminDashboard')}</h1>
            
            <section className="mb-12">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">{t('manageProducts')}</h2>
                    <button onClick={() => handleAddNew('product')} className="bg-blue-600 text-white px-4 py-2 rounded-lg">{t('addNew')}</button>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                    {products.map(p => (
                        <div key={p.id} className="flex justify-between items-center p-2 border-b">
                            <span>{p.name.uz} / {p.name.ru}</span>
                            <div>
                                <button onClick={() => handleEdit(p, 'product')} className="text-sm bg-gray-200 px-3 py-1 rounded mr-2">{t('edit')}</button>
                                <button onClick={() => handleDelete(p.id, 'product')} className="text-sm bg-red-500 text-white px-3 py-1 rounded">{t('delete')}</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            
            <section className="mb-12">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">{t('manageTeam')}</h2>
                    <button onClick={() => handleAddNew('team')} className="bg-blue-600 text-white px-4 py-2 rounded-lg">{t('addNew')}</button>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                    {teamMembers.map(m => (
                        <div key={m.id} className="flex justify-between items-center p-2 border-b">
                            <span>{m.name}</span>
                            <div>
                                <button onClick={() => handleEdit(m, 'team')} className="text-sm bg-gray-200 px-3 py-1 rounded mr-2">{t('edit')}</button>
                                <button onClick={() => handleDelete(m.id, 'team')} className="text-sm bg-red-500 text-white px-3 py-1 rounded">{t('delete')}</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

             <section>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">{t('manageTestimonials')}</h2>
                    <button onClick={() => handleAddNew('testimonial')} className="bg-blue-600 text-white px-4 py-2 rounded-lg">{t('addNew')}</button>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                    {testimonials.map(item => (
                        <div key={item.id} className="flex justify-between items-center p-2 border-b">
                            <span>{item.author}</span>
                            <div>
                                <button onClick={() => handleEdit(item, 'testimonial')} className="text-sm bg-gray-200 px-3 py-1 rounded mr-2">{t('edit')}</button>
                                <button onClick={() => handleDelete(item.id, 'testimonial')} className="text-sm bg-red-500 text-white px-3 py-1 rounded">{t('delete')}</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            
            {modalOpen && currentItem && itemType && (
                <EditModal 
                    item={currentItem}
                    itemType={itemType}
                    onClose={() => setModalOpen(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
};

interface EditModalProps {
    item: ManageableItem;
    itemType: ItemType;
    onClose: () => void;
    onSave: (item: ManageableItem) => void;
}

const EditModal: React.FC<EditModalProps> = ({ item, itemType, onClose, onSave }) => {
    const [formData, setFormData] = useState(item);
    const { t } = useAppContext();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [field, lang] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [field]: { ...(prev as any)[field], [lang]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };
    
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const filePromises = files.map(file => {
                return new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => resolve(reader.result as string);
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                });
            });

            Promise.all(filePromises).then(base64Images => {
                setFormData(prev => {
                    const currentImages = (prev as Product).images || [];
                    return {
                        ...prev,
                        images: [...currentImages, ...base64Images],
                    };
                });
            });
        }
    };

    const removeImage = (index: number) => {
        setFormData(prev => {
            const currentImages = (prev as Product).images || [];
            return {
                ...prev,
                images: currentImages.filter((_, i) => i !== index),
            };
        });
    };

    return (
        <Modal isOpen={true} onClose={onClose} title={`${t('edit')} ${itemType}`}>
            <div className="space-y-4 max-h-[70vh] overflow-y-auto p-2">
                {itemType === 'product' && (
                    <>
                        <label className="block text-sm font-medium text-gray-700">Type</label>
                        <select name="type" value={(formData as Product).type} onChange={handleChange} className="w-full p-2 border rounded">
                            <option value="dress">Wedding Dress</option>
                            <option value="suit">Men's Suit</option>
                        </select>
                        <input name="name.uz" value={(formData as Product).name.uz} onChange={handleChange} placeholder="Name (UZ)" className="w-full p-2 border rounded"/>
                        <input name="name.ru" value={(formData as Product).name.ru} onChange={handleChange} placeholder="Name (RU)" className="w-full p-2 border rounded"/>
                        <textarea name="description.uz" value={(formData as Product).description.uz} onChange={handleChange} placeholder="Description (UZ)" className="w-full p-2 border rounded"/>
                        <textarea name="description.ru" value={(formData as Product).description.ru} onChange={handleChange} placeholder="Description (RU)" className="w-full p-2 border rounded"/>
                        <input name="price" value={(formData as Product).price} onChange={handleChange} placeholder="Price" className="w-full p-2 border rounded"/>
                        
                        <label className="block text-sm font-medium text-gray-700">{t('images')}</label>
                        <div className="grid grid-cols-3 gap-2 mb-2 p-2 border rounded-md min-h-[6rem]">
                            {(formData as Product).images.map((img, index) => (
                                <div key={index} className="relative group">
                                    <img src={img} className="w-full h-24 object-cover rounded" alt={`preview ${index}`}/>
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                        aria-label={t('removeImage')}
                                    >&times;</button>
                                </div>
                            ))}
                        </div>
                        <input type="file" multiple accept="image/*" onChange={handleImageChange} className="w-full p-2 border rounded"/>
                    </>
                )}
                 {itemType === 'team' && (
                    <>
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select name="role" value={(formData as TeamMember).role} onChange={handleChange} className="w-full p-2 border rounded">
                            <option value="stylist">Stylist</option>
                            <option value="tailor">Tailor</option>
                        </select>
                        <input name="name" value={(formData as TeamMember).name} onChange={handleChange} placeholder="Name" className="w-full p-2 border rounded"/>
                        <input name="experience" type="number" value={(formData as TeamMember).experience} onChange={handleChange} placeholder="Experience (years)" className="w-full p-2 border rounded"/>
                        <input name="imageUrl" value={(formData as TeamMember).imageUrl} onChange={handleChange} placeholder="Image URL" className="w-full p-2 border rounded"/>
                        <textarea name="bio.uz" value={(formData as TeamMember).bio.uz} onChange={handleChange} placeholder="Bio (UZ)" className="w-full p-2 border rounded"/>
                        <textarea name="bio.ru" value={(formData as TeamMember).bio.ru} onChange={handleChange} placeholder="Bio (RU)" className="w-full p-2 border rounded"/>
                    </>
                )}
                 {itemType === 'testimonial' && (
                    <>
                        <input name="author" value={(formData as Testimonial).author} onChange={handleChange} placeholder="Author" className="w-full p-2 border rounded"/>
                        <textarea name="text.uz" value={(formData as Testimonial).text.uz} onChange={handleChange} placeholder="Text (UZ)" className="w-full p-2 border rounded"/>
                        <textarea name="text.ru" value={(formData as Testimonial).text.ru} onChange={handleChange} placeholder="Text (RU)" className="w-full p-2 border rounded"/>
                        <input name="likes" type="number" value={(formData as Testimonial).likes} onChange={handleChange} placeholder="Likes" className="w-full p-2 border rounded"/>
                    </>
                )}
            </div>
            <div className="flex justify-end mt-6 space-x-4">
                <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-lg">{t('cancel')}</button>
                <button type="button" onClick={() => onSave(formData)} className="px-4 py-2 bg-blue-600 text-white rounded-lg">{t('save')}</button>
            </div>
        </Modal>
    );
};


export default AdminDashboardPage;