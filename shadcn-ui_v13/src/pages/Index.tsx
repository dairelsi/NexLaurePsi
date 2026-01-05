import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useData } from '@/context/DataContext';
import { Users, CalendarCheck, TrendingUp, Clock, Plus, Calendar as CalendarIcon, DollarSign } from 'lucide-react';

export default function Index() {
  const { patients, appointments, transactions } = useData();
  const navigate = useNavigate();

  // Get today's date in YYYY-MM-DD format (local time)
  const today = new Date().toLocaleDateString('en-CA'); // en-CA gives YYYY-MM-DD

  // Calculate metrics
  const activePatients = patients.filter(p => p.status === 'Active').length;
  const todayAppointments = appointments.filter(a => a.date === today).length;
  
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const monthlyIncome = transactions
    .filter(t => {
      const tDate = new Date(t.date);
      return t.type === 'Income' && tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
    })
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Filter and sort upcoming appointments
  const upcomingAppointments = appointments
    .filter(a => a.date >= today && a.status !== 'Cancelled')
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.time.localeCompare(b.time);
    })
    .slice(0, 5);

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Bom dia, Dra. Fabiana</h1>
          <p className="text-slate-500 mt-2">Aqui está o resumo da sua clínica hoje ({new Date().toLocaleDateString('pt-BR')}).</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Pacientes Ativos</CardTitle>
              <div className="p-2 bg-teal-50 rounded-full group-hover:bg-teal-100 transition-colors">
                <Users className="w-4 h-4 text-teal-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{activePatients}</div>
              <p className="text-xs text-slate-500 mt-1">Total cadastrado</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Consultas Hoje</CardTitle>
              <div className="p-2 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <CalendarCheck className="w-4 h-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{todayAppointments}</div>
              <p className="text-xs text-slate-500 mt-1">Agendadas para hoje</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Faturamento (Mês)</CardTitle>
              <div className="p-2 bg-emerald-50 rounded-full group-hover:bg-emerald-100 transition-colors">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">R$ {monthlyIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
              <p className="text-xs text-emerald-600 mt-1 font-medium">Mês atual</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Horas Clínicas</CardTitle>
              <div className="p-2 bg-purple-50 rounded-full group-hover:bg-purple-100 transition-colors">
                <Clock className="w-4 h-4 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">--</div>
              <p className="text-xs text-slate-500 mt-1">Em desenvolvimento</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Next Appointments */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Próximos Atendimentos</h2>
              <button 
                onClick={() => navigate('/calendar')}
                className="text-sm text-teal-600 font-medium hover:underline hover:text-teal-700"
              >
                Ver agenda completa
              </button>
            </div>
            
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="p-0">
                {upcomingAppointments.length > 0 ? (
                  upcomingAppointments.map((apt, index) => {
                    const patient = patients.find(p => p.id === apt.patientId);
                    const patientName = patient ? patient.name : 'Paciente não encontrado';
                    
                    return (
                      <div key={apt.id} className={`flex items-center p-4 hover:bg-slate-50 transition-colors ${index !== upcomingAppointments.length - 1 ? 'border-b border-slate-100' : ''}`}>
                        <div className="w-20 text-center">
                          <p className="text-sm font-bold text-slate-900">{apt.time}</p>
                          <p className="text-xs text-slate-500">{new Date(apt.date + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</p>
                        </div>
                        <div className="flex-1 ml-4">
                          <p className="font-medium text-slate-900">{patientName}</p>
                          <p className="text-sm text-slate-500">{apt.type}</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium 
                          ${apt.status === 'Scheduled' ? 'bg-blue-50 text-blue-700' : 
                            apt.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>
                          {apt.status === 'Scheduled' ? 'Agendado' : apt.status === 'Completed' ? 'Concluído' : 'Cancelado'}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-slate-500">
                    Nenhum agendamento futuro encontrado.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions / Welcome Image */}
          <div className="space-y-6">
            <Card className="overflow-hidden border-slate-200 shadow-sm">
              <img 
                src="/assets/dashboard-welcome-calm.jpg" 
                alt="Office" 
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Acesso Rápido</h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => navigate('/patients')}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-700 transition-all border border-transparent hover:border-teal-100 group"
                  >
                    <div className="p-2 bg-white rounded-md shadow-sm group-hover:text-teal-600 transition-colors">
                      <Plus className="w-4 h-4" />
                    </div>
                    <span className="font-medium">Novo Paciente</span>
                  </button>
                  
                  <button 
                    onClick={() => navigate('/calendar')}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-700 transition-all border border-transparent hover:border-teal-100 group"
                  >
                    <div className="p-2 bg-white rounded-md shadow-sm group-hover:text-teal-600 transition-colors">
                      <CalendarIcon className="w-4 h-4" />
                    </div>
                    <span className="font-medium">Agendar Sessão</span>
                  </button>
                  
                  <button 
                    onClick={() => navigate('/financial')}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-700 transition-all border border-transparent hover:border-teal-100 group"
                  >
                    <div className="p-2 bg-white rounded-md shadow-sm group-hover:text-teal-600 transition-colors">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <span className="font-medium">Registrar Despesa</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}