import { useState } from 'react';
import { Table, type ColumnConfig } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Dialog } from '../components/ui/Dialog';
import { IncomeForm, type IncomeFormData } from '../components/forms/IncomeForm';
import { createIncome, deleteIncome, updateIncome } from '../api/income';
import { useIncome } from '../components/hooks/use-income';

const headers = [
  { label: 'Source', key: 'source' },
  { label: 'Description', key: 'description' },
  { label: 'Amount', key: 'amount' },
  { label: 'Date', key: 'date', render: (value: string) => new Date(value).toLocaleDateString() },
] as ColumnConfig[];

function IncomePage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const { incomes, incomeById, isIncomesLoading, isIncomeByIdLoading, refetchIncomes } = useIncome({
    id: currentId,
  });
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const handleSubmit = async (data: IncomeFormData) => {
    const saved = currentId ? await updateIncome(currentId, data) : await createIncome(data);

    if (saved) {
      await refetchIncomes();
      setIsDialogOpen(false);
      setCurrentId(null);
    }
  };

  const handleDelete = async (index: string) => {
    // Call delete API
    const deleted = await deleteIncome(index);
    if (deleted) {
      await refetchIncomes();
      setOpenDeleteDialog(false);
      setCurrentId(null);
    }
  };

  const handleEdit = (index: string) => {
    setCurrentId(index);
    setIsDialogOpen(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-[32px] font-semibold text-[#3B1B4C]">Income management</h1>
        <Button variant="primary" onClick={() => setIsDialogOpen(true)}>
          Add income
        </Button>
      </div>

      {/* Tableau des revenus */}
      {isIncomesLoading ? (
        <div>Loading...</div>
      ) : (
        <Table
          headers={headers}
          data={incomes}
          onEditRow={handleEdit}
          onDeleteRow={(id) => {
            setCurrentId(id);
            setOpenDeleteDialog(true);
          }}
        />
      )}

      {/* Dialog de formulaire */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
          setCurrentId(null);
        }}
        title={incomeById ? 'Edit income' : 'Add income'}
      >
        {isIncomeByIdLoading ? (
          <div>Loading...</div>
        ) : (
          <IncomeForm
            initialData={incomeById}
            onSubmit={handleSubmit}
            onCancel={() => {
              setIsDialogOpen(false);
              setCurrentId(null);
            }}
          />
        )}
      </Dialog>

      {/* Confirmation suppresion */}
      {currentId && incomeById && (
        <Dialog
          isOpen={openDeleteDialog}
          onClose={() => {
            setOpenDeleteDialog(false);
            setCurrentId(null);
          }}
          title={`Delete income : ${incomeById.source}`}
        >
          <div className="space-y-4">
            <p>Are you sure you want to delete this income? This action cannot be undone.</p>
            <div className="flex justify-end space-x-2">
              <Button variant="secondary" onClick={() => setOpenDeleteDialog(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => handleDelete(currentId)}>
                Delete
              </Button>
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
}

export default IncomePage;
