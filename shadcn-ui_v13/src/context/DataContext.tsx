import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { PostgrestError } from '@supabase/supabase-js';

// Types
export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthDate?: string;
  occupation?: string;
  status: 'Active' | 'Inactive';
  lastSession?: string;
  nextSession?: string;
  notes: string; // General notes
  history?: string; // Medical history
  avatar?: string;
}

export interface ClinicalNote {
  id: string;
  patientId: string;
  date: string;
  content: string;
  type: 'Evolução' | 'Anamnese' | 'Avaliação';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName?: string; // Optional, can be derived
  date: string; // ISO string
  time: string;
  type: 'Online' | 'Presencial';
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  notes?: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'Income' | 'Expense';
  date: string;
  category: string;
}

interface DataContextType {
  patients: Patient[];
  appointments: Appointment[];
  transactions: Transaction[];
  clinicalNotes: ClinicalNote[];
  loading: boolean;
  error: string | null;
  addPatient: (patient: Omit<Patient, 'id'>) => Promise<void>;
  updatePatient: (id: string, data: Partial<Patient>) => Promise<void>;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => Promise<void>;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
  addClinicalNote: (note: Omit<ClinicalNote, 'id'>) => Promise<void>;
  getPatient: (id: string) => Patient | undefined;
  getPatientNotes: (patientId: string) => ClinicalNote[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [clinicalNotes, setClinicalNotes] = useState<ClinicalNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Helper to handle Supabase errors
  const handleSupabaseError = (err: PostgrestError | Error | unknown, context: string) => {
    console.error(`Error in ${context}:`, err);
    let message = 'Ocorreu um erro inesperado.';
    
    let errorMessage = '';
    if (err && typeof err === 'object' && 'message' in err) {
      errorMessage = (err as { message: string }).message;
    }

    // Check for specific Supabase errors
    if (errorMessage.includes('relation') && errorMessage.includes('does not exist')) {
      message = 'Erro crítico: Tabelas não encontradas ou nome incorreto. Execute o script SQL atualizado.';
    } else if (errorMessage.includes('column') && errorMessage.includes('does not exist')) {
      message = 'Erro de estrutura: Colunas faltando no banco de dados. Atualize seu SQL.';
    } else if (errorMessage.includes('fetch')) {
      message = 'Erro de conexão. Verifique sua internet ou as chaves do Supabase.';
    } else if (errorMessage) {
      message = `Erro: ${errorMessage}`;
    }

    setError(message);
    toast.error(message, { duration: 8000 });
  };

  // Initial Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch Patients with mapping
        const { data: patientsData, error: patientsError } = await supabase
          .from('patients')
          .select('*, birthDate:birth_date, lastSession:last_session, nextSession:next_session');
        if (patientsError) throw patientsError;
        setPatients(patientsData || []);

        // Fetch Appointments with mapping
        const { data: appointmentsData, error: appointmentsError } = await supabase
          .from('appointments')
          .select('*, patientId:patient_id');
        if (appointmentsError) throw appointmentsError;
        setAppointments(appointmentsData || []);

        // Fetch Transactions
        const { data: transactionsData, error: transactionsError } = await supabase
          .from('transactions')
          .select('*');
        if (transactionsError) throw transactionsError;
        setTransactions(transactionsData || []);

        // Fetch Clinical Notes with mapping
        const { data: notesData, error: notesError } = await supabase
          .from('clinical_notes')
          .select('*, patientId:patient_id');
        if (notesError) throw notesError;
        setClinicalNotes(notesData || []);

      } catch (err) {
        handleSupabaseError(err, 'fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const addPatient = async (patientData: Omit<Patient, 'id'>) => {
    try {
      // Map camelCase to snake_case for DB
      const dbData = {
        name: patientData.name,
        email: patientData.email,
        phone: patientData.phone,
        status: patientData.status,
        history: patientData.history,
        notes: patientData.notes,
        birth_date: patientData.birthDate,
        occupation: patientData.occupation,
        avatar: patientData.avatar,
        last_session: patientData.lastSession,
        next_session: patientData.nextSession
      };

      const { data, error } = await supabase.from('patients').insert([dbData]).select().single();
      if (error) throw error;

      // Map back to camelCase for state
      const newPatient: Patient = {
        ...data,
        birthDate: data.birth_date,
        lastSession: data.last_session,
        nextSession: data.next_session
      };

      setPatients((prev) => [...prev, newPatient]);
      toast.success('Paciente adicionado com sucesso!');
    } catch (err) {
      handleSupabaseError(err, 'adding patient');
    }
  };
  
  const updatePatient = async (id: string, updateData: Partial<Patient>) => {
    try {
      // Map camelCase to snake_case for DB
      const dbData: Record<string, unknown> = { ...updateData };
      if (updateData.birthDate) { dbData.birth_date = updateData.birthDate; delete dbData.birthDate; }
      if (updateData.lastSession) { dbData.last_session = updateData.lastSession; delete dbData.lastSession; }
      if (updateData.nextSession) { dbData.next_session = updateData.nextSession; delete dbData.nextSession; }

      const { data, error } = await supabase.from('patients').update(dbData).eq('id', id).select().single();
      if (error) throw error;

      // Map back or just merge local updateData
      setPatients((prev) => prev.map(p => p.id === id ? { ...p, ...updateData } : p));
      toast.success('Paciente atualizado com sucesso!');
    } catch (err) {
      handleSupabaseError(err, 'updating patient');
    }
  };

  const addAppointment = async (appointmentData: Omit<Appointment, 'id'>) => {
    try {
      const dbData = {
        patient_id: appointmentData.patientId,
        date: appointmentData.date,
        time: appointmentData.time,
        type: appointmentData.type,
        status: appointmentData.status,
        notes: appointmentData.notes
      };

      const { data, error } = await supabase.from('appointments').insert([dbData]).select().single();
      if (error) throw error;

      const newAppointment: Appointment = {
        ...data,
        patientId: data.patient_id
      };

      setAppointments((prev) => [...prev, newAppointment]);
      toast.success('Agendamento criado com sucesso!');
    } catch (err) {
      handleSupabaseError(err, 'adding appointment');
    }
  };

  const addTransaction = async (transactionData: Omit<Transaction, 'id'>) => {
    try {
      const { data, error } = await supabase.from('transactions').insert([transactionData]).select().single();
      if (error) throw error;
      setTransactions((prev) => [...prev, data]);
      toast.success('Transação registrada com sucesso!');
    } catch (err) {
      handleSupabaseError(err, 'adding transaction');
    }
  };
  
  const addClinicalNote = async (noteData: Omit<ClinicalNote, 'id'>) => {
    try {
      const dbData = {
        patient_id: noteData.patientId,
        date: noteData.date,
        content: noteData.content,
        type: noteData.type
      };

      const { data, error } = await supabase.from('clinical_notes').insert([dbData]).select().single();
      if (error) throw error;

      const newNote: ClinicalNote = {
        ...data,
        patientId: data.patient_id
      };

      setClinicalNotes((prev) => [newNote, ...prev]);
      toast.success('Anotação salva com sucesso!');
    } catch (err) {
      handleSupabaseError(err, 'adding clinical note');
    }
  };
  
  const getPatient = (id: string) => patients.find(p => p.id === id);
  const getPatientNotes = (patientId: string) => clinicalNotes.filter(n => n.patientId === patientId);

  return (
    <DataContext.Provider value={{ 
      patients, appointments, transactions, clinicalNotes, loading, error,
      addPatient, updatePatient, addAppointment, addTransaction, addClinicalNote, 
      getPatient, getPatientNotes 
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};