import { useEffect, useState } from 'react';
import { Pencil, Trash2, Plus, Search, CheckCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar'; // Import Sidebar

interface Category {
  id: string;
  name: string;
}

const API_URL = 'http://localhost:4000/api/categories';

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [editing, setEditing] = useState<Category | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [messageType, setMessageType] = useState<'create' | 'update' | 'delete'>('create');

  // Load all categories
  const loadCategories = async () => {
    try {
      const res = await fetch(API_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies
      });
      if (!res.ok) throw new Error('Error loading categories');
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Show temporary success message
  const showSuccessMessage = (message: string, type: 'create' | 'update' | 'delete') => {
    setSuccessMessage(message);
    setMessageType(type);
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  // Add or update a category
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      const headers = {
        'Content-Type': 'application/json',
      };

      if (editing) {
        // Update
        const res = await fetch(`${API_URL}/${editing.id}`, {
          method: 'PUT',
          headers,
          body: JSON.stringify({ name }),
          credentials: 'include', // Include cookies
        });
        if (!res.ok) throw new Error('Error updating category');

        setEditing(null);
        showSuccessMessage('Category updated successfully', 'update');
      } else {
        // Create
        const res = await fetch(API_URL, {
          method: 'POST',
          headers,
          body: JSON.stringify({ name }),
          credentials: 'include', // Include cookies
        });
        if (!res.ok) throw new Error('Error creating category');

        showSuccessMessage('Category created successfully', 'create');
      }

      setName('');
      setShowForm(false);
      loadCategories();
    } catch (error) {
      console.error(error);
    }
  };

  // Delete a category
  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies
      });
      if (!res.ok && res.status !== 204) throw new Error('Error deleting category');

      showSuccessMessage('Category deleted successfully', 'delete');
      loadCategories();
    } catch (error) {
      console.error(error);
    }
  };

  // Prepare for editing
  const handleEdit = (cat: Category) => {
    setEditing(cat);
    setName(cat.name);
    setShowForm(true);
  };

  // Cancel editing/creation
  const handleCancel = () => {
    setEditing(null);
    setName('');
    setShowForm(false);
  };

  // Open the creation form
  const handleNewCategory = () => {
    setEditing(null);
    setName('');
    setShowForm(true);
  };

  // Filter categories based on search term
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.id.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Determine message color based on type
  const getMessageColor = () => {
    switch (messageType) {
      case 'create':
        return 'bg-purple-100 border-purple-400 text-purple-700';
      case 'update':
        return 'bg-green-100 border-green-400 text-green-700';
      case 'delete':
        return 'bg-orange-100 border-orange-400 text-orange-700';
      default:
        return 'bg-green-100 border-green-400 text-green-700';
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Include Sidebar */}
      <Sidebar />
      
      {/* Main content */}
      <div className="p-6 ml-0 lg:ml-64 transition-all duration-300 min-h-screen bg-gray-50 w-full">
      {/* Contenu principal */}
      <div className="p-6 ml-0 lg:ml-64 transition-all duration-300 min-h-screen bg-gray-50 w-full" data-aos="fade-up">
        <div className="max-w-7xl mx-auto">
          {/* Success message with variable color */}
          {successMessage && (
            <div className={`mb-6 p-4 border rounded-lg flex items-center ${getMessageColor()}`}>
              <CheckCircle size={20} className="mr-3" />
              {successMessage}
            </div>
          )}

          {/* Header with counter */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-3 text-gray-800">Categories</h1>
            <p className="text-gray-600 mb-6">Manage your expense categories</p>

            <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-purple-600">{categories.length}</div>
              <div className="text-gray-600">Categories created</div>
            </div>
          </div>

          {/* Add button and search bar */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
            <button
              onClick={handleNewCategory}
              className="flex items-center gap-2 bg-purple-600 text-white px-5 py-3 rounded-lg hover:bg-purple-700 transition shadow-md"
            >
              <Plus size={18} /> New Category
            </button>

            <div className="relative w-full lg:w-80">
              <Search
                size={18}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search by ID or name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-gray-300 p-3 pl-12 rounded-lg w-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 my-8"></div>

          {/* Form */}
          {showForm && (
            <div className="mb-8 p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6 text-gray-800">
                {editing ? 'Edit Category' : 'Create New Category'}
              </h3>
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Category Name
                </label>
                <input
                  type="text"
                  placeholder={editing ? '' : 'Ex: Food, Transportation...'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  {editing ? 'Save' : 'Create'}
                </button>
              </div>
            </div>
          )}

          {/* Categories list */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Category List</h2>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="p-4 font-medium text-left text-gray-700">ID</th>
                    <th className="p-4 font-medium text-left text-gray-700">Name</th>
                    <th className="p-4 font-medium text-right text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.map((cat) => (
                    <tr key={cat.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-4 font-mono text-sm text-gray-600">{cat.id}</td>
                      <td className="p-4 font-medium text-gray-800">{cat.name}</td>
                      <td className="p-4">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleEdit(cat)}
                            className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition"
                            title="Edit"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(cat.id)}
                            className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredCategories.length === 0 && (
                    <tr>
                      <td colSpan={3} className="p-8 text-center text-gray-500">
                        {searchTerm
                          ? 'No categories match your search'
                          : 'No categories found'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;