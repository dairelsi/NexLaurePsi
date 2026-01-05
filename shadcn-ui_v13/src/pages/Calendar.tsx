import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useData } from '@/context/DataContext';
import { ChevronLeft, ChevronRight, Plus, Video, MapPin, Calendar as CalendarIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function Calendar() {
  const { appointments, addAppointment, patients } = useData();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isNewAppointmentOpen, setIsNewAppointmentOpen] = useState(false);
  
  // New Appointment Form State
  const [newAppointment, setNewAppointment] = useState({
    patientId: '',
    date: new Date().toISOString().split('T')[0],
    time: '',
    type: 'Online' as const
  });

  // Calendar Logic
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const handleCreateAppointment = () => {
    if (newAppointment.patientId && newAppointment.date && newAppointment.time) {
      const patient = patients.find(p => p.id === newAppointment.patientId);
      if (patient) {
        addAppointment({
          patientId: patient.id,
          patientName: patient.name,
          date: newAppointment.date,
          time: newAppointment.time,
          type: newAppointment.type,
          status: 'Scheduled'
        });
        setIsNewAppointmentOpen(false);
        // Toast is handled in DataContext
        setNewAppointment({
          patientId: '',
          date: new Date().toISOString().split('T')[0],
          time: '',
          type: 'Online'
        });
      }
    }
  };

  const getAppointmentsForDay = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.filter(apt => apt.date === dateStr).sort((a, b) => a.time.localeCompare(b.time));
  };

  const renderCalendarDays = () => {
    const days = [];
    const today = new Date();
    const isCurrentMonth = today.getMonth() === currentDate.getMonth() && today.getFullYear() === currentDate.getFullYear();

    // Empty cells for previous month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-32 border-b border-r border-slate-100 bg-slate-50/30"></div>);
    }

    // Days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayAppointments = getAppointmentsForDay(day);
      const isToday = isCurrentMonth && day === today.getDate();

      days.push(
        <div key={day} className={`h-32 border-b border-r border-slate-100 p-2 transition-colors hover:bg-slate-50 relative group ${isToday ? 'bg-teal-50/30' : ''}`}>
          <div className="flex justify-between items-start mb-1">
            <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full 
              ${isToday ? 'bg-teal-600 text-white' : 'text-slate-700'}`}>
              {day}
            </span>
            <button 
              onClick={() => {
                setNewAppointment(prev => ({ 
                  ...prev, 
                  date: `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` 
                }));
                setIsNewAppointmentOpen(true);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-200 rounded text-slate-500 transition-opacity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
          
          <div className="space-y-1 overflow-y-auto max-h-[80px] custom-scrollbar">
            {dayAppointments.map(apt => (
              <div 
                key={apt.id} 
                className={`px-2 py-1 rounded text-xs truncate border-l-2 cursor-pointer transition-all hover:brightness-95
                  ${apt.type === 'Online' 
                    ? 'bg-blue-50 border-blue-500 text-blue-700' 
                    : 'bg-emerald-50 border-emerald-500 text-emerald-700'}`}
                title={`${apt.time} - ${apt.patientName || 'Paciente'} (${apt.type})`}
              >
                <span className="font-bold mr-1">{apt.time}</span>
                {apt.patientName?.split(' ')[0] || 'Paciente'}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <AppLayout>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        {/* Calendar Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <CalendarIcon className="w-8 h-8 text-teal-600" />
              Agenda
            </h1>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <Button variant="ghost" size="icon" onClick={prevMonth} className="h-8 w-8 hover:text-teal-600">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="px-4 font-semibold text-slate-700 w-32 text-center">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </span>
              <Button variant="ghost" size="icon" onClick={nextMonth} className="h-8 w-8 hover:text-teal-600">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <Button variant="outline" size="sm" onClick={goToToday} className="text-slate-600">
              Hoje
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" className="hidden md:flex items-center gap-2 text-slate-600" onClick={() => toast.info('Integração com Google Agenda em breve!')}>
              <img src="/images/GoogleCalendar.jpg" alt="Google" className="w-4 h-4" />
              Sincronizar Google
            </Button>

            <Dialog open={isNewAppointmentOpen} onOpenChange={setIsNewAppointmentOpen}>
              <DialogTrigger asChild>
                <Button className="bg-teal-600 hover:bg-teal-700 shadow-sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Agendamento
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Agendar Sessão</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label>Paciente</Label>
                    <Select 
                      value={newAppointment.patientId} 
                      onValueChange={(val) => setNewAppointment({...newAppointment, patientId: val})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o paciente" />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map(p => (
                          <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label>Data</Label>
                      <Input 
                        type="date" 
                        value={newAppointment.date}
                        onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Horário</Label>
                      <Input 
                        type="time" 
                        value={newAppointment.time}
                        onChange={(e) => setNewAppointment({...newAppointment, time: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label>Modalidade</Label>
                    <Select 
                      value={newAppointment.type} 
                      onValueChange={(val) => setNewAppointment({...newAppointment, type: val as 'Online' | 'Presencial'})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Online">
                          <div className="flex items-center gap-2">
                            <Video className="w-4 h-4 text-blue-500" />
                            Online
                          </div>
                        </SelectItem>
                        <SelectItem value="Presencial">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-emerald-500" />
                            Presencial
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleCreateAppointment} className="bg-teal-600 hover:bg-teal-700">
                    Confirmar Agendamento
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Calendar Grid */}
        <Card className="flex-1 border-slate-200 shadow-sm overflow-hidden flex flex-col">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
            {['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'].map((day) => (
              <div key={day} className="py-3 text-center text-sm font-semibold text-slate-600 uppercase tracking-wider">
                {day}
              </div>
            ))}
          </div>
          
          {/* Days Grid */}
          <div className="grid grid-cols-7 flex-1 overflow-y-auto bg-white">
            {renderCalendarDays()}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}