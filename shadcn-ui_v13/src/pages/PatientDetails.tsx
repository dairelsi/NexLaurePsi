import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useData } from '@/context/DataContext';
import { ArrowLeft, Save, Plus, Calendar, FileText, Download, FileType } from 'lucide-react';
import { toast } from 'sonner';
import { jsPDF } from 'jspdf';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { patients, updatePatient, clinicalNotes, addClinicalNote } = useData();
  
  const patient = patients.find(p => p.id === id);
  const patientNotes = clinicalNotes.filter(n => n.patientId === id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const [activeTab, setActiveTab] = useState('evolution');
  
  // Edit Form State
  const [formData, setFormData] = useState({
    name: patient?.name || '',
    email: patient?.email || '',
    phone: patient?.phone || '',
    status: patient?.status || 'Active',
    history: patient?.history || ''
  });

  // New Note State
  const [newNote, setNewNote] = useState({
    content: '',
    type: 'Evolução' as const
  });

  if (!patient) {
    return <div>Paciente não encontrado</div>;
  }

  const handleSavePatient = () => {
    updatePatient(patient.id, {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      status: formData.status as 'Active' | 'Inactive',
      history: formData.history
    });
    // Toast is handled in DataContext
  };

  const handleAddNote = () => {
    if (!newNote.content.trim()) return;

    addClinicalNote({
      patientId: patient.id,
      date: new Date().toISOString(),
      content: newNote.content,
      type: newNote.type
    });
    
    setNewNote({ content: '', type: 'Evolução' });
    // Toast is handled in DataContext
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(13, 148, 136); // Teal color
    doc.text('Nexlaure - Prontuário Clínico', 20, 20);
    
    // Patient Info
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Paciente: ${patient.name}`, 20, 40);
    doc.text(`Email: ${patient.email}`, 20, 48);
    doc.text(`Telefone: ${patient.phone}`, 20, 56);
    doc.text(`Data de Emissão: ${new Date().toLocaleDateString('pt-BR')}`, 20, 64);
    
    doc.line(20, 70, 190, 70);
    
    let yPos = 80;

    // Clinical History (Fixed)
    if (patient.history) {
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text('Histórico Clínico', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      const splitHistory = doc.splitTextToSize(patient.history, 170);
      doc.text(splitHistory, 20, yPos);
      yPos += (splitHistory.length * 7) + 10;
    }

    // Evolutions
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text('Evolução & Sessões', 20, yPos);
    yPos += 10;

    patientNotes.forEach((note) => {
      // Check if we need a new page
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      const dateStr = new Date(note.date).toLocaleDateString('pt-BR', {
        day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
      doc.text(`${dateStr} - ${note.type}`, 20, yPos);
      yPos += 6;

      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      const splitNote = doc.splitTextToSize(note.content, 170);
      doc.text(splitNote, 20, yPos);
      
      yPos += (splitNote.length * 6) + 10;
    });

    doc.save(`Prontuario_${patient.name.replace(/\s+/g, '_')}.pdf`);
    toast.success('PDF gerado com sucesso!');
  };

  const handleExportWord = () => {
    const header = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Prontuário - ${patient.name}</title></head><body>
    `;
    
    const content = `
      <h1 style="color: #0d9488; font-family: Arial, sans-serif;">Nexlaure - Prontuário Clínico</h1>
      <br/>
      <p><strong>Paciente:</strong> ${patient.name}</p>
      <p><strong>Email:</strong> ${patient.email}</p>
      <p><strong>Telefone:</strong> ${patient.phone}</p>
      <p><strong>Data de Emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
      <hr/>
      
      ${patient.history ? `
        <h2 style="font-family: Arial, sans-serif;">Histórico Clínico</h2>
        <p style="font-family: Arial, sans-serif;">${patient.history}</p>
        <br/>
      ` : ''}
      
      <h2 style="font-family: Arial, sans-serif;">Evolução & Sessões</h2>
      ${patientNotes.map(note => `
        <div style="margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
          <p style="color: #666; font-size: 12px; margin-bottom: 5px;">
            ${new Date(note.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} - <strong>${note.type}</strong>
          </p>
          <p style="font-family: Arial, sans-serif; white-space: pre-wrap;">${note.content}</p>
        </div>
      `).join('')}
    `;

    const footer = "</body></html>";
    const sourceHTML = header + content + footer;
    
    const source = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
    const fileDownload = document.createElement("a");
    document.body.appendChild(fileDownload);
    fileDownload.href = source;
    fileDownload.download = `Prontuario_${patient.name.replace(/\s+/g, '_')}.doc`;
    fileDownload.click();
    document.body.removeChild(fileDownload);
    toast.success('Arquivo Word gerado com sucesso!');
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/patients')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{patient.name}</h1>
              <p className="text-slate-500">Prontuário Eletrônico</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  Exportar Prontuário
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleExportPDF} className="cursor-pointer gap-2">
                  <FileText className="w-4 h-4 text-red-500" />
                  Exportar como PDF
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleExportWord} className="cursor-pointer gap-2">
                  <FileType className="w-4 h-4 text-blue-600" />
                  Exportar como Word
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="evolution">Evolução</TabsTrigger>
            <TabsTrigger value="details">Dados Cadastrais</TabsTrigger>
            <TabsTrigger value="history">Histórico</TabsTrigger>
          </TabsList>

          {/* Evolution Tab */}
          <TabsContent value="evolution" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Nova Anotação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-1/4">
                    <Label>Tipo</Label>
                    <select 
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={newNote.type}
                      onChange={(e) => setNewNote({...newNote, type: e.target.value as 'Evolução' | 'Avaliação' | 'Anamnese'})}
                    >
                      <option>Evolução</option>
                      <option>Avaliação</option>
                      <option>Anamnese</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <Label>Data</Label>
                    <div className="flex h-10 w-full items-center px-3 text-sm text-slate-500 bg-slate-50 rounded-md border">
                      {new Date().toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                </div>
                <div>
                  <Label>Descrição</Label>
                  <Textarea 
                    placeholder="Descreva o andamento da sessão..." 
                    className="h-32 mt-2"
                    value={newNote.content}
                    onChange={(e) => setNewNote({...newNote, content: e.target.value})}
                  />
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleAddNote} className="bg-teal-600 hover:bg-teal-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Evolução
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-600" />
                Histórico de Sessões
              </h3>
              {patientNotes.length === 0 ? (
                <div className="text-center py-10 text-slate-500 bg-slate-50 rounded-lg border border-dashed">
                  Nenhuma anotação registrada ainda.
                </div>
              ) : (
                patientNotes.map((note) => (
                  <Card key={note.id} className="border-l-4 border-l-teal-500">
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-medium text-teal-700 bg-teal-50 px-2 py-1 rounded">
                          {note.type}
                        </span>
                        <span className="text-sm text-slate-500">
                          {new Date(note.date).toLocaleDateString('pt-BR', {
                            day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                          })}
                        </span>
                      </div>
                      <p className="text-slate-700 whitespace-pre-wrap">{note.content}</p>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Details Tab */}
          <TabsContent value="details" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Dados Pessoais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nome Completo</Label>
                    <Input 
                      value={formData.name} 
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input 
                      value={formData.email} 
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Telefone</Label>
                    <Input 
                      value={formData.phone} 
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <select 
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value as 'Active' | 'Inactive'})}
                    >
                      <option value="Active">Ativo</option>
                      <option value="Inactive">Inativo</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <Button onClick={handleSavePatient} className="bg-teal-600 hover:bg-teal-700">
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Histórico Clínico Fixo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Anotações Importantes (Alergias, Histórico Familiar, etc)</Label>
                  <Textarea 
                    className="min-h-[300px]" 
                    placeholder="Digite aqui informações que devem ficar sempre visíveis..."
                    value={formData.history}
                    onChange={(e) => setFormData({...formData, history: e.target.value})}
                  />
                </div>
                <div className="flex justify-end pt-4">
                  <Button onClick={handleSavePatient} className="bg-teal-600 hover:bg-teal-700">
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Histórico
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}