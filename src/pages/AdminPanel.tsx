import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Mail,
  ChefHat,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, MenuItem, ContactSubmission } from '../lib/supabase';

export function AdminPanel() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'menu' | 'contacts'>('menu');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'pizza',
    image_url: '',
    is_available: true,
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'menu') {
        const { data, error } = await supabase
          .from('menu_items')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setMenuItems(data || []);
      } else {
        const { data, error } = await supabase
          .from('contact_submissions')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setContacts(data || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingItem) {
        const { error } = await supabase
          .from('menu_items')
          .update({
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            category: formData.category,
            image_url: formData.image_url,
            is_available: formData.is_available,
          })
          .eq('id', editingItem.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('menu_items').insert([
          {
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            category: formData.category,
            image_url: formData.image_url,
            is_available: formData.is_available,
          },
        ]);

        if (error) throw error;
      }

      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'pizza',
        image_url: '',
        is_available: true,
      });
      setShowAddForm(false);
      setEditingItem(null);
      fetchData();
    } catch (error) {
      console.error('Error saving menu item:', error);
    }
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image_url: item.image_url,
      is_available: item.is_available,
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        const { error } = await supabase
          .from('menu_items')
          .delete()
          .eq('id', id);

        if (error) throw error;
        fetchData();
      } catch (error) {
        console.error('Error deleting menu item:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-cottage-cream">
      <nav className="bg-cottage-green-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <ChefHat className="h-8 w-8 text-cottage-orange-500" />
              <div>
                <h1 className="text-2xl font-serif font-bold text-cottage-cream">
                  Admin Panel
                </h1>
                <p className="text-sm text-cottage-sand">
                  {user?.email}
                </p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-2 bg-cottage-orange-500 hover:bg-cottage-orange-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('menu')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              activeTab === 'menu'
                ? 'bg-cottage-orange-500 text-white shadow-lg'
                : 'bg-white text-cottage-brown hover:bg-cottage-sand'
            }`}
          >
            Menu Items
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              activeTab === 'contacts'
                ? 'bg-cottage-orange-500 text-white shadow-lg'
                : 'bg-white text-cottage-brown hover:bg-cottage-sand'
            }`}
          >
            Contact Submissions
          </button>
        </div>

        {activeTab === 'menu' && (
          <div>
            <div className="mb-6">
              <button
                onClick={() => {
                  setShowAddForm(!showAddForm);
                  setEditingItem(null);
                  setFormData({
                    name: '',
                    description: '',
                    price: '',
                    category: 'pizza',
                    image_url: '',
                    is_available: true,
                  });
                }}
                className="flex items-center space-x-2 bg-cottage-green-600 hover:bg-cottage-green-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
              >
                <Plus className="h-5 w-5" />
                <span>Add New Item</span>
              </button>
            </div>

            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 mb-8"
              >
                <h3 className="text-2xl font-serif font-bold text-cottage-green-700 mb-4">
                  {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-cottage-green-700 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-lg border-2 border-cottage-sand focus:border-cottage-orange-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-cottage-green-700 mb-2">
                        Price
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({ ...formData, price: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-lg border-2 border-cottage-sand focus:border-cottage-orange-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-cottage-green-700 mb-2">
                      Description
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className="w-full px-4 py-2 rounded-lg border-2 border-cottage-sand focus:border-cottage-orange-500 focus:outline-none"
                    ></textarea>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-cottage-green-700 mb-2">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-lg border-2 border-cottage-sand focus:border-cottage-orange-500 focus:outline-none"
                      >
                        <option value="pizza">Pizza</option>
                        <option value="appetizer">Appetizer</option>
                        <option value="dessert">Dessert</option>
                        <option value="drink">Drink</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-cottage-green-700 mb-2">
                        Available
                      </label>
                      <select
                        value={formData.is_available ? 'true' : 'false'}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            is_available: e.target.value === 'true',
                          })
                        }
                        className="w-full px-4 py-2 rounded-lg border-2 border-cottage-sand focus:border-cottage-orange-500 focus:outline-none"
                      >
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-cottage-green-700 mb-2">
                      Image URL
                    </label>
                    <input
                      type="url"
                      required
                      value={formData.image_url}
                      onChange={(e) =>
                        setFormData({ ...formData, image_url: e.target.value })
                      }
                      className="w-full px-4 py-2 rounded-lg border-2 border-cottage-sand focus:border-cottage-orange-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="bg-cottage-orange-500 hover:bg-cottage-orange-600 text-white px-6 py-2 rounded-lg transition-colors duration-200"
                    >
                      {editingItem ? 'Update' : 'Add'} Item
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm(false);
                        setEditingItem(null);
                      }}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-lg transition-colors duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cottage-orange-500 mx-auto"></div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white rounded-lg shadow-lg overflow-hidden"
                  >
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-cottage-green-700">
                          {item.name}
                        </h3>
                        <span className="text-lg font-bold text-cottage-orange-500">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-sm text-cottage-brown mb-2">
                        {item.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            item.is_available
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {item.is_available ? 'Available' : 'Unavailable'}
                        </span>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded transition-colors duration-200"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded transition-colors duration-200"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'contacts' && (
          <div>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cottage-orange-500 mx-auto"></div>
              </div>
            ) : (
              <div className="space-y-4">
                {contacts.map((contact) => (
                  <motion.div
                    key={contact.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white rounded-lg shadow-lg p-6"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-cottage-orange-100 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-cottage-orange-500" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-bold text-cottage-green-700">
                              {contact.name}
                            </h3>
                            <p className="text-sm text-cottage-brown">
                              {contact.email}
                              {contact.phone && ` • ${contact.phone}`}
                            </p>
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(contact.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-cottage-brown">{contact.message}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {contacts.length === 0 && (
                  <div className="text-center py-12 text-cottage-brown">
                    No contact submissions yet
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
