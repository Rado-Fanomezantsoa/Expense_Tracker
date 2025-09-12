import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, Loader } from "lucide-react";

interface ExpenseFormData {
  description: string;
  categoryId: string;
  amount: string;
  date: string;
  type: "ONE_TIME" | "RECURRING";
  startDate: string;
  endDate: string;
}

interface Category {
  id: string;
  name: string;
}

const API_BASE_URL = "http://localhost:4000";
const API_URL = `${API_BASE_URL}/api/expenses`;
const CATEGORIES_API_URL = `${API_BASE_URL}/api/categories`;

const ExpenseFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState<ExpenseFormData>({
    description: "",
    categoryId: "",
    amount: "",
    date: "",
    type: "ONE_TIME",
    startDate: "",
    endDate: ""
  });
  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");

  const loadCategories = async () => {
    try {
      setCategoriesLoading(true);
      const res = await fetch(CATEGORIES_API_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Unknown server error" }));
        console.error("Error loading categories:", res.status, errorData);
        if (res.status === 401) {
          setError("Session expired. Please log in again.");
          setTimeout(() => navigate("/login"), 2000);
        } else {
          setError(`Unable to load categories: ${errorData.message || "Server error"}`);
        }
        throw new Error(`Server error: ${res.status} - ${errorData.message || "Unknown error"}`);
      }
      
      const data = await res.json();
      console.log("Loaded categories:", data);
      setCategories(data);
      
      if (data.length > 0 && !isEditing && !formData.categoryId) {
        setFormData(prev => ({ ...prev, categoryId: data[0].id }));
      } else if (data.length === 0) {
        setError("No categories available. Please create a category before adding an expense.");
      }
    } catch (error: any) {
      console.error("Error in loadCategories:", error.message);
      setError(`Failed to load categories: ${error.message || "Unknown error"}`);
    } finally {
      setCategoriesLoading(false);
    }
  };

  const loadExpense = async () => {
    if (!id) return;

    try {
      setLoading(true);
      console.log("Fetching expense with ID:", id);
      const res = await fetch(`${API_URL}/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Unknown server error" }));
        console.error("Server error in loadExpense:", res.status, errorData);
        if (res.status === 404) {
          setError("The requested expense does not exist.");
          setTimeout(() => navigate("/expenses"), 2000);
        } else if (res.status === 401) {
          setError("Session expired. Please log in again.");
          setTimeout(() => navigate("/login"), 2000);
        } else {
          setError(`Unable to load expense: ${errorData.message || "Server error"}`);
        }
        throw new Error(`Server error: ${res.status} - ${errorData.message || "Unknown error"}`);
      }
      
      const expense = await res.json();
      console.log("Loaded expense:", expense);
      setFormData({
        description: expense.description || "",
        categoryId: expense.categoryId || "",
        amount: expense.amount?.toString() || "",
        date: expense.date ? new Date(expense.date).toISOString().split('T')[0] : "",
        type: expense.type || "ONE_TIME",
        startDate: expense.startDate ? new Date(expense.startDate).toISOString().split('T')[0] : "",
        endDate: expense.endDate ? new Date(expense.endDate).toISOString().split('T')[0] : ""
      });
    } catch (error: any) {
      console.error("Error in loadExpense:", error.message);
      setError(`Failed to load expense: ${error.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      try {
        console.log("Initializing ExpenseFormPage, isEditing:", isEditing, "ID:", id);
        await loadCategories();
        if (isEditing) {
          await loadExpense();
        }
      } catch (error: any) {
        console.error("Error in initialize:", error.message);
        setError(`Initialization failed: ${error.message || "Unknown error"}`);
      }
    };
    initialize();
  }, [id, isEditing, navigate]);

  const showSuccessMessage = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => {
      setSuccessMessage("");
      navigate("/expenses");
    }, 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Enhanced validation
    if (!formData.categoryId) {
      setError("Please select a valid category");
      return;
    }
    if (!formData.amount) {
      setError("Please enter an amount");
      return;
    }
    if (!formData.date) {
      setError("Please select a date");
      return;
    }

    const amountValue = parseFloat(formData.amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      setError("Amount must be a positive number");
      return;
    }

    const dateObj = new Date(formData.date);
    if (isNaN(dateObj.getTime())) {
      setError("The selected date is invalid");
      return;
    }

    const categoryExists = categories.find(cat => cat.id === formData.categoryId);
    if (!categoryExists) {
      setError("The selected category does not exist");
      return;
    }

    if (formData.type === "RECURRING") {
      if (formData.startDate && isNaN(new Date(formData.startDate).getTime())) {
        setError("The start date is invalid");
        return;
      }
      if (formData.endDate && isNaN(new Date(formData.endDate).getTime())) {
        setError("The end date is invalid");
        return;
      }
      if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
        setError("End date must be after start date");
        return;
      }
    }

    try {
      setLoading(true);
      setError("");

      const requestBody: any = {
        amount: amountValue,
        date: dateObj.toISOString(),
        categoryId: formData.categoryId,
        type: formData.type
      };

      if (formData.description.trim()) {
        requestBody.description = formData.description.trim();
      } else {
        requestBody.description = null;
      }

      if (formData.type === "RECURRING") {
        requestBody.startDate = formData.startDate ? new Date(formData.startDate).toISOString() : null;
        requestBody.endDate = formData.endDate ? new Date(formData.endDate).toISOString() : null;
      } else {
        requestBody.startDate = null;
        requestBody.endDate = null;
      }

      const url = isEditing ? `${API_URL}/${id}/edit` : `${API_URL}/new`; // Updated for creation
      const method = isEditing ? "PUT" : "POST";
      
      console.log("Submitting to:", url);
      console.log("Method:", method);
      console.log("Request Body:", JSON.stringify(requestBody, null, 2));
      console.log("Headers:", {
        "Content-Type": "application/json",
        "Cookie": `authToken=${document.cookie.split('; ').find(row => row.startsWith('authToken='))?.split('=')[1] || 'not found'}`
      });

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
        credentials: "include",
      });

      if (!res.ok) {
        let errorData;
        try {
          errorData = await res.json();
        } catch (e) {
          errorData = { message: `Server responded with status ${res.status}` };
        }
        console.error(`Server error in handleSubmit: Status ${res.status}`, errorData);
        if (res.status === 404) {
          setError(isEditing ? "The expense does not exist or you lack permission to edit it." : "The expense creation endpoint was not found.");
        } else if (res.status === 400) {
          setError(errorData.message || "Invalid data submitted. Please check the fields.");
        } else if (res.status === 401) {
          setError("Session expired. Please log in again.");
          setTimeout(() => navigate("/login"), 2000);
        } else if (res.status === 500) {
          setError("Server error occurred while saving the expense. Please try again later.");
        } else {
          setError(`Failed to save expense: ${errorData.message || "Unknown server error"}`);
        }
        throw new Error(`Server error: ${res.status} - ${errorData.message || "Unknown error"}`);
      }

      const responseData = await res.json();
      console.log("Response:", responseData);

      const successMsg = isEditing 
        ? "Expense updated successfully" 
        : "Expense created successfully";
       
      showSuccessMessage(successMsg);

    } catch (error: any) {
      console.error("Error in handleSubmit:", error.message, error.stack);
      setError(`Failed to save expense: ${error.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof ExpenseFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError("");
  };

  if (categoriesLoading) {
    return (
      <div className="p-6 max-w-2xl mx-auto flex justify-center items-center h-64">
        <div className="flex flex-col items-center">
          <Loader className="animate-spin h-8 w-8 text-purple-600 mb-4" />
          <p className="text-gray-500">Loading categories...</p>
        </div>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
          <strong>Error:</strong> No categories available. Please create a category before adding an expense.
        </div>
        <Link
          to="/expenses"
          className="flex items-center text-purple-600 hover:text-purple-800"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to expense list
        </Link>
      </div>
    );
  }

  if (loading && isEditing) {
    return (
      <div className="p-6 max-w-2xl mx-auto flex justify-center items-center h-64">
        <div className="flex flex-col items-center">
          <Loader className="animate-spin h-8 w-8 text-purple-600 mb-4" />
          <p className="text-gray-500">Loading expense...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6 flex items-center">
        <Link
          to="/expenses"
          className="flex items-center text-purple-600 hover:text-purple-800 mr-4"
        >
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold">
          {isEditing ? "Edit Expense" : "New Expense"}
        </h1>
      </div>

      {successMessage && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md flex items-center">
          <CheckCircle size={20} className="mr-2" />
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
          <strong>Error:</strong> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <input
              type="text"
              placeholder="Ex: Groceries, Fuel..."
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="border p-2 rounded-md w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => handleInputChange('categoryId', e.target.value)}
              className="border p-2 rounded-md w-full"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount (MGA) *
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => handleInputChange('amount', e.target.value)}
              className="border p-2 rounded-md w-full"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date *
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              className="border p-2 rounded-md w-full"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => handleInputChange('type', e.target.value as "ONE_TIME" | "RECURRING")}
              className="border p-2 rounded-md w-full"
            >
              <option value="ONE_TIME">One-time</option>
              <option value="RECURRING">Recurring</option>
            </select>
          </div>
          
          {formData.type === "RECURRING" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  className="border p-2 rounded-md w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  className="border p-2 rounded-md w-full"
                />
              </div>
            </>
          )}
        </div>
        
        <div className="flex gap-2 pt-6 mt-6 border-t">
          <Link
            to="/expenses"
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading || !formData.categoryId || categories.length === 0}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition disabled:opacity-50"
          >
            {loading ? "Processing..." : (isEditing ? "Save" : "Create")}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseFormPage;