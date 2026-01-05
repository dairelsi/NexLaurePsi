import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useData, Patient } from '@/context/DataContext';
import { Search, Plus, Phone, Mail, Calendar, MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function Patients() {
  const { patients, addPatient } = useData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isNewPatientOpen, setIsNewPatientOpen] = useState(false);

  // New Patient Form State
  const [newPatient, setNewPatient] = useState<Partial<Patient>>({
    name: '',
    email: '',
    phone: '',
    status: 'Active',
    notes: ''
  });

  const filteredPatients = patients.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreatePatient = () => {
    if (newPatient.name && newPatient.email) {
      addPatient({
        name: newPatient.name,
        email: newPatient.email,
        phone: newPatient.phone || '',
        status: newPatient.status || 'Active',
        notes: newPatient.notes || '',
        avatar: `https://i.pravatar.cc/150?u=${Math.random()}`
      });
      setIsNewPatientOpen(false);
      setNewPatient({ name: '', email: '', phone: '', status: 'Active', notes: '' });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Pacientes</h1>
            <p className="text-slate-500 mt-2">Gerencie seus prontuários e cadastros.</p>
          </div>
          
          <Dialog open={isNewPatientOpen} onOpenChange={setIsNewPatientOpen}>
            <DialogTrigger asChild>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Novo Paciente
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Cadastrar Novo Paciente</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input 
                    id="name" 
                    value={newPatient.name} 
                    onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email"
                    value={newPatient.email} 
                    onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input 
                    id="phone" 
                    value={newPatient.phone} 
                    onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleCreatePatient} className="bg-teal-600 hover:bg-teal-700">
                  Salvar Cadastro
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Buscar por nome ou email..." 
              className="pl-10 border-slate-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Status:</span>
            <select className="text-sm border-slate-200 rounded-md p-2 bg-white focus:ring-teal-500 focus:border-teal-500">
              <option>Todos</option>
              <option>Ativos</option>
              <option>Inativos</option>
            </select>
          </div>
        </div>

        {/* Patients Grid */}
        {filteredPatients.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPatients.map((patient) => (
              <Card key={patient.id} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={patient.avatar} />
                      <AvatarFallback>{patient.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4 text-slate-400" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => navigate(`/patients/${patient.id}`)}>
                          Ver Prontuário
                        </DropdownMenuItem>
                        <DropdownMenuItem>Editar Dados</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Arquivar</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  <h3 className="font-semibold text-slate-900 mb-1">{patient.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium 
                      ${patient.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      {patient.status === 'Active' ? 'Em Acompanhamento' : 'Inativo'}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span className="truncate">{patient.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      <span>{patient.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Última: {patient.lastSession ? new Date(patient.lastSession).toLocaleDateString('pt-BR') : 'Nenhuma'}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                    <Button 
                      onClick={() => navigate(`/patients/${patient.id}`)}
                      variant="outline" 
                      className="w-full text-teal-700 border-teal-200 hover:bg-teal-50 hover:text-teal-800"
                    >
                      Acessar Prontuário
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed border-slate-300">
            <img src="/assets/empty-state-patients.png" alt="No patients" className="w-48 h-48 mx-auto mb-4 object-contain opacity-80" />
            <h3 className="text-lg font-medium text-slate-900">Nenhum paciente encontrado</h3>
            <p className="text-slate-500 mt-1">Tente ajustar sua busca ou adicione um novo paciente.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}