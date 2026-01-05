import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useData } from '@/context/DataContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function Reports() {
  const { transactions, appointments } = useData();

  // Mock data for charts since we have limited real data
  const financialData = [
    { name: 'Jan', receita: 4000, despesas: 2400 },
    { name: 'Fev', receita: 3000, despesas: 1398 },
    { name: 'Mar', receita: 2000, despesas: 9800 },
    { name: 'Abr', receita: 2780, despesas: 3908 },
    { name: 'Mai', receita: 1890, despesas: 4800 },
    { name: 'Jun', receita: 2390, despesas: 3800 },
    { name: 'Jul', receita: 3490, despesas: 4300 },
  ];

  const sessionsData = [
    { name: 'Seg', sessions: 4 },
    { name: 'Ter', sessions: 6 },
    { name: 'Qua', sessions: 5 },
    { name: 'Qui', sessions: 7 },
    { name: 'Sex', sessions: 3 },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Relatórios</h1>
          <p className="text-slate-500 mt-2">Análise de desempenho e evolução da clínica.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Financial Chart */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">Evolução Financeira (Semestral)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={financialData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `R$${value}`} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      cursor={{ fill: '#f1f5f9' }}
                    />
                    <Bar dataKey="receita" fill="#0F766E" radius={[4, 4, 0, 0]} name="Receita" />
                    <Bar dataKey="despesas" fill="#EF4444" radius={[4, 4, 0, 0]} name="Despesas" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Sessions Volume Chart */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">Volume de Atendimentos por Dia</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sessionsData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line type="monotone" dataKey="sessions" stroke="#0EA5E9" strokeWidth={3} dot={{ r: 4, fill: '#0EA5E9', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-teal-50 border-teal-100">
            <CardContent className="p-6">
              <h3 className="font-semibold text-teal-900 mb-2">Taxa de Retenção</h3>
              <p className="text-3xl font-bold text-teal-700">85%</p>
              <p className="text-sm text-teal-600 mt-1">Pacientes ativos por mais de 3 meses</p>
            </CardContent>
          </Card>
          <Card className="bg-blue-50 border-blue-100">
            <CardContent className="p-6">
              <h3 className="font-semibold text-blue-900 mb-2">Média de Sessões/Semana</h3>
              <p className="text-3xl font-bold text-blue-700">18</p>
              <p className="text-sm text-blue-600 mt-1">Capacidade atual: 75%</p>
            </CardContent>
          </Card>
          <Card className="bg-purple-50 border-purple-100">
            <CardContent className="p-6">
              <h3 className="font-semibold text-purple-900 mb-2">Ticket Médio</h3>
              <p className="text-3xl font-bold text-purple-700">R$ 180</p>
              <p className="text-sm text-purple-600 mt-1">Por sessão realizada</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}