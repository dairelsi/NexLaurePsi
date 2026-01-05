import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useData, Transaction } from '@/context/DataContext';
import { ArrowUpCircle, ArrowDownCircle, DollarSign, Filter } from 'lucide-react';

export default function Financial() {
  const { transactions, addTransaction } = useData();
  const [isNewTxOpen, setIsNewTxOpen] = useState(false);

  // New Transaction Form State
  const [newTx, setNewTx] = useState<Partial<Transaction>>({
    description: '',
    amount: 0,
    type: 'Income',
    category: 'Consultas',
    date: new Date().toISOString().split('T')[0]
  });

  const income = transactions.filter(t => t.type === 'Income').reduce((acc, curr) => acc + curr.amount, 0);
  const expenses = transactions.filter(t => t.type === 'Expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = income - expenses;

  const handleCreateTransaction = () => {
    if (newTx.description && newTx.amount) {
      addTransaction({
        description: newTx.description,
        amount: Number(newTx.amount),
        type: newTx.type || 'Income',
        category: newTx.category || 'Consultas',
        date: newTx.date || new Date().toISOString()
      });
      setIsNewTxOpen(false);
      setNewTx({ description: '', amount: 0, type: 'Income', category: 'Consultas', date: new Date().toISOString().split('T')[0] });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Financeiro</h1>
            <p className="text-slate-500 mt-2">Controle de fluxo de caixa e pagamentos.</p>
          </div>
          
          <Dialog open={isNewTxOpen} onOpenChange={setIsNewTxOpen}>
            <DialogTrigger asChild>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                <DollarSign className="w-4 h-4 mr-2" />
                Nova Transação
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Registrar Transação</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Descrição</Label>
                  <Input 
                    value={newTx.description} 
                    onChange={(e) => setNewTx({...newTx, description: e.target.value})}
                    placeholder="Ex: Sessão Ana Silva"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Valor (R$)</Label>
                    <Input 
                      type="number" 
                      value={newTx.amount} 
                      onChange={(e) => setNewTx({...newTx, amount: Number(e.target.value)})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Data</Label>
                    <Input 
                      type="date" 
                      value={newTx.date} 
                      onChange={(e) => setNewTx({...newTx, date: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Tipo</Label>
                    <Select 
                      value={newTx.type} 
                      onValueChange={(val) => setNewTx({...newTx, type: val as 'Income' | 'Expense'})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Income">Receita</SelectItem>
                        <SelectItem value="Expense">Despesa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Categoria</Label>
                    <Select 
                      value={newTx.category} 
                      onValueChange={(val) => setNewTx({...newTx, category: val})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Consultas">Consultas</SelectItem>
                        <SelectItem value="Supervisão">Supervisão</SelectItem>
                        <SelectItem value="Infraestrutura">Infraestrutura</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Outros">Outros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleCreateTransaction} className="bg-teal-600 hover:bg-teal-700">
                  Salvar
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Financial Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Entradas (Mês)</CardTitle>
              <ArrowUpCircle className="w-4 h-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">R$ {income.toLocaleString('pt-BR')}</div>
            </CardContent>
          </Card>
          
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Saídas (Mês)</CardTitle>
              <ArrowDownCircle className="w-4 h-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">R$ {expenses.toLocaleString('pt-BR')}</div>
            </CardContent>
          </Card>

          <Card className={`border-slate-200 shadow-sm ${balance >= 0 ? 'bg-emerald-50/50' : 'bg-red-50/50'}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Saldo Líquido</CardTitle>
              <DollarSign className="w-4 h-4 text-slate-500" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${balance >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                R$ {balance.toLocaleString('pt-BR')}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Transactions Table */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-slate-900">Histórico de Transações</CardTitle>
            <Button variant="outline" size="sm" className="text-slate-600">
              <Filter className="w-4 h-4 mr-2" />
              Filtrar
            </Button>
          </CardHeader>
          <CardContent>
            <div className="relative overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-500">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                  <tr>
                    <th className="px-6 py-3">Data</th>
                    <th className="px-6 py-3">Descrição</th>
                    <th className="px-6 py-3">Categoria</th>
                    <th className="px-6 py-3 text-right">Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="bg-white border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {new Date(tx.date).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="px-6 py-4">{tx.description}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600">
                          {tx.category}
                        </span>
                      </td>
                      <td className={`px-6 py-4 text-right font-bold ${tx.type === 'Income' ? 'text-emerald-600' : 'text-red-600'}`}>
                        {tx.type === 'Income' ? '+' : '-'} R$ {tx.amount.toLocaleString('pt-BR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}