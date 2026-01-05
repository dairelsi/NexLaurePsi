import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';

export default function Settings() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Configurações</h1>
          <p className="text-slate-500 mt-2">Gerencie seu perfil e preferências do sistema.</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="profile">Perfil Profissional</TabsTrigger>
            <TabsTrigger value="clinic">Dados da Clínica</TabsTrigger>
            <TabsTrigger value="notifications">Notificações</TabsTrigger>
            <TabsTrigger value="security">Segurança</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle>Informações Pessoais</CardTitle>
                <CardDescription>Seus dados visíveis nos documentos e recibos.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input id="name" defaultValue="Fabiana de Gusmão" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="crp">CRP</Label>
                    <Input id="crp" defaultValue="06/12345" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Profissional</Label>
                    <Input id="email" type="email" defaultValue="fabiana.psi@nexlaure.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone / WhatsApp</Label>
                    <Input id="phone" defaultValue="(11) 99999-8888" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Minibiografia (para site/perfil)</Label>
                  <Textarea id="bio" placeholder="Fale um pouco sobre sua abordagem..." className="h-24" />
                </div>
                <div className="flex justify-end">
                  <Button className="bg-teal-600 hover:bg-teal-700">Salvar Alterações</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clinic">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle>Configurações da Clínica</CardTitle>
                <CardDescription>Endereço e dados fiscais.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="clinicName">Nome da Clínica / Consultório</Label>
                  <Input id="clinicName" defaultValue="Consultório de Psicologia Nexlaure" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Endereço Completo</Label>
                  <Input id="address" placeholder="Rua, Número, Bairro, Cidade - UF" />
                </div>
                <div className="flex justify-end">
                  <Button className="bg-teal-600 hover:bg-teal-700">Salvar Alterações</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle>Preferências de Notificação</CardTitle>
                <CardDescription>Escolha como deseja ser avisado.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Lembretes de Sessão</Label>
                    <p className="text-sm text-slate-500">Receber alerta 15min antes de cada atendimento.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Resumo Diário por Email</Label>
                    <p className="text-sm text-slate-500">Receber agenda do dia seguinte às 20h.</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}