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

const API_BASE_URL = "http://localhost:4000"; // Vérifiez que ce port correspond à votre backend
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
  const [renderError, setRenderError] = useState<string | null>(null);

  const getToken = () => {
    const token = localStorage.getItem("token");
    console.log("Token récupéré:", token ? "Présent" : "Absent");
    return token;
  };

  const loadCategories = async () => {
    try {
      console.log("Démarrage de loadCategories");
      const token = getToken();
      if (!token) {
        console.error("Token manquant dans loadCategories");
        setError("Token manquant - Veuillez vous reconnecter");
        setCategoriesLoading(false);
        return;
      }

      console.log("Appel de l'API categories:", CATEGORIES_API_URL);
      setCategoriesLoading(true);
      
      const res = await fetch(CATEGORIES_API_URL, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });
      
      console.log("Statut de la réponse pour catégories:", res.status);
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Erreur serveur inconnue" }));
        console.error("Erreur serveur dans loadCategories:", errorData);
        if (res.status === 401) {
          setError("Session expirée. Veuillez vous reconnecter.");
        } else {
          setError("Impossible de charger les catégories. Veuillez réessayer.");
        }
        throw new Error(`Erreur serveur: ${res.status} - ${errorData.message || "Erreur inconnue"}`);
      }
      
      const data = await res.json();
      console.log("Catégories chargées:", JSON.stringify(data, null, 2));
      setCategories(data);
      
      if (data.length > 0 && !isEditing && !formData.categoryId) {
        console.log("Sélection de la première catégorie par défaut:", data[0].id);
        setFormData(prev => ({ ...prev, categoryId: data[0].id }));
      } else if (data.length === 0) {
        console.warn("Aucune catégorie disponible");
        setError("Aucune catégorie disponible. Veuillez en créer une avant d'ajouter une dépense.");
      }
    } catch (error: any) {
      console.error("Erreur globale dans loadCategories:", error.message);
      setError("Impossible de charger les catégories. Veuillez réessayer.");
    } finally {
      setCategoriesLoading(false);
    }
  };

  const loadExpense = async () => {
    if (!id) return;

    try {
      console.log("Démarrage de loadExpense pour ID:", id);
      const token = getToken();
      if (!token) {
        console.error("Token manquant dans loadExpense");
        setError("Token manquant - Veuillez vous reconnecter");
        return;
      }

      const expenseUrl = `${API_URL}/${id}`;
      console.log("Appel de l'API dépense:", expenseUrl);
      setLoading(true);
      
      const res = await fetch(expenseUrl, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });
      
      console.log("Statut de la réponse pour dépense:", res.status);
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Erreur serveur inconnue" }));
        console.error("Erreur serveur dans loadExpense:", errorData);
        if (res.status === 404) {
          setError("La dépense demandée n'existe pas.");
        } else if (res.status === 401) {
          setError("Session expirée. Veuillez vous reconnecter.");
        } else {
          setError("Impossible de charger la dépense. Veuillez réessayer.");
        }
        throw new Error(`Erreur serveur: ${res.status} - ${errorData.message || "Erreur inconnue"}`);
      }
      
      const expense = await res.json();
      console.log("Dépense chargée:", JSON.stringify(expense, null, 2));
      
      setFormData({
        description: expense.description || "",
        categoryId: expense.categoryId || "",
        amount: expense.amount?.toString() || "",
        date: expense.date ? expense.date.split('T')[0] : "",
        type: expense.type || "ONE_TIME",
        startDate: expense.startDate ? expense.startDate.split('T')[0] : "",
        endDate: expense.endDate ? expense.endDate.split('T')[0] : ""
      });
    } catch (error: any) {
      console.error("Erreur globale dans loadExpense:", error.message);
      setError("Impossible de charger la dépense. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("useEffect exécuté, isEditing:", isEditing);
    const initialize = async () => {
      try {
        await loadCategories();
        if (isEditing) {
          await loadExpense();
        }
      } catch (error: any) {
        console.error("Erreur dans useEffect:", error.message);
        setRenderError("Une erreur est survenue lors de l'initialisation. Veuillez réessayer.");
      }
    };
    initialize();
  }, [id, isEditing]);

  const showSuccessMessage = (message: string) => {
    console.log("Affichage du message de succès:", message);
    setSuccessMessage(message);
    setTimeout(() => {
      setSuccessMessage("");
      navigate("/expenses");
    }, 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log("FormData avant soumission:", JSON.stringify(formData, null, 2));
    
    // Validation des champs obligatoires
    if (!formData.categoryId) {
      setError("Veuillez sélectionner une catégorie");
      console.log("Validation échouée: categoryId manquant");
      return;
    }
    if (!formData.amount) {
      setError("Veuillez entrer un montant");
      console.log("Validation échouée: montant manquant");
      return;
    }
    if (!formData.date) {
      setError("Veuillez sélectionner une date");
      console.log("Validation échouée: date manquante");
      return;
    }

    const amountValue = parseFloat(formData.amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      setError("Le montant doit être un nombre positif");
      console.log("Validation échouée: montant invalide");
      return;
    }

    // Vérifier si la date est valide
    const dateObj = new Date(formData.date);
    if (isNaN(dateObj.getTime())) {
      setError("La date sélectionnée est invalide");
      console.log("Validation échouée: date invalide");
      return;
    }

    // Vérifier si categoryId est valide
    const categoryExists = categories.find(cat => cat.id === formData.categoryId);
    if (!categoryExists) {
      setError("La catégorie sélectionnée est invalide ou n'existe pas");
      console.log("Validation échouée: categoryId invalide", formData.categoryId);
      return;
    }

    try {
      const token = getToken();
      console.log("Token pour création:", token ? "Présent" : "Absent");
      if (!token) {
        setError("Session expirée. Veuillez vous reconnecter.");
        console.log("Token manquant dans handleSubmit");
        return;
      }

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
      }

      if (formData.type === "RECURRING") {
        if (formData.startDate && !isNaN(new Date(formData.startDate).getTime())) {
          requestBody.startDate = new Date(formData.startDate).toISOString();
        } else if (formData.startDate) {
          setError("La date de début est invalide");
          console.log("Validation échouée: startDate invalide");
          setLoading(false);
          return;
        }
        if (formData.endDate && !isNaN(new Date(formData.endDate).getTime())) {
          requestBody.endDate = new Date(formData.endDate).toISOString();
        } else if (formData.endDate) {
          setError("La date de fin est invalide");
          console.log("Validation échouée: endDate invalide");
          setLoading(false);
          return;
        }
      }

      console.log("Corps de la requête envoyé:", JSON.stringify(requestBody, null, 2));
      console.log("URL appelée:", isEditing ? `${API_URL}/${id}/edit` : `${API_URL}/new`);

      const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      };

      let url = `${API_URL}/new`;
      let method = "POST";

      if (isEditing) {
        url = `${API_URL}/${id}/edit`;
        method = "PUT";
      }
      
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(requestBody),
      });

      console.log("Statut de la réponse:", res.status);

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Erreur serveur inconnue" }));
        console.error("Erreur serveur dans handleSubmit:", errorData);
        if (res.status === 404) {
          setError("Le service demandé est introuvable. Veuillez vérifier votre connexion ou réessayer.");
        } else if (res.status === 400) {
          setError(errorData.message || "Les données envoyées sont invalides. Veuillez vérifier les champs.");
        } else if (res.status === 401) {
          setError("Session expirée. Veuillez vous reconnecter.");
        } else {
          setError("Une erreur est survenue. Veuillez réessayer.");
        }
        throw new Error(`Erreur serveur: ${res.status} - ${errorData.message || "Erreur inconnue"}`);
      }

      const responseData = await res.json();
      console.log("Réponse de l'API:", JSON.stringify(responseData, null, 2));

      const successMsg = isEditing 
        ? "Dépense mise à jour avec succès" 
        : "Dépense créée avec succès";
       
      console.log("Succès:", successMsg);
      showSuccessMessage(successMsg);

    } catch (error: any) {
      console.error("Erreur globale dans handleSubmit:", error.message);
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof ExpenseFormData, value: string) => {
    console.log(`Mise à jour du champ ${field}:`, value);
    setFormData(prev => ({ ...prev, [field]: value }));
    setError("");
  };

  if (renderError) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
          <strong>Erreur:</strong> {renderError}
        </div>
        <Link
          to="/expenses"
          className="flex items-center text-purple-600 hover:text-purple-800"
        >
          <ArrowLeft size={20} className="mr-2" />
          Retour à la liste des dépenses
        </Link>
      </div>
    );
  }

  if (loading && isEditing) {
    return (
      <div className="p-6 max-w-2xl mx-auto flex justify-center items-center h-64">
        <div className="flex flex-col items-center">
          <Loader className="animate-spin h-8 w-8 text-purple-600 mb-4" />
          <p className="text-gray-500">Chargement de la dépense...</p>
        </div>
      </div>
    );
  }

  if (categoriesLoading) {
    return (
      <div className="p-6 max-w-2xl mx-auto flex justify-center items-center h-64">
        <div className="flex flex-col items-center">
          <Loader className="animate-spin h-8 w-8 text-purple-600 mb-4" />
          <p className="text-gray-500">Chargement des catégories...</p>
        </div>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
          <strong>Erreur:</strong> Aucune catégorie disponible. Veuillez créer une catégorie avant d'ajouter une dépense.
        </div>
        <Link
          to="/expenses"
          className="flex items-center text-purple-600 hover:text-purple-800"
        >
          <ArrowLeft size={20} className="mr-2" />
          Retour à la liste des dépenses
        </Link>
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
          {isEditing ? "Modifier la dépense" : "Nouvelle dépense"}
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
          <strong>Erreur:</strong> {error}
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
              placeholder="Ex: Courses alimentaires, Essence..."
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="border p-2 rounded-md w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Catégorie *
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => handleInputChange('categoryId', e.target.value)}
              className="border p-2 rounded-md w-full"
              required
            >
              <option value="">Sélectionnez une catégorie</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Montant (€) *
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
              <option value="ONE_TIME">Ponctuelle</option>
              <option value="RECURRING">Récurrente</option>
            </select>
          </div>
          
          {formData.type === "RECURRING" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date de début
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
                  Date de fin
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
            Annuler
          </Link>
          <button
            type="submit"
            disabled={loading || !formData.categoryId || categories.length === 0}
            onClick={() => console.log("État du bouton: loading=", loading, " categoryId=", formData.categoryId, " categories count=", categories.length)}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition disabled:opacity-50"
          >
            {loading ? "En cours..." : (isEditing ? "Sauvegarder" : "Créer")}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseFormPage;