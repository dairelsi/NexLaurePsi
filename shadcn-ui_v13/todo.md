# Nexlaure - Sistema de Gestão para Psicologia

## Diretrizes de Design

### Referências de Design
- **Estilo**: Minimalista, Limpo, Profissional, Calmante (Saúde Mental).
- **Inspiração**: Sistemas SaaS modernos de saúde (ex: Doctoralia, SimplePractice).

### Paleta de Cores
- **Primária**: #0F766E (Teal/Verde Petróleo - transmite calma e profissionalismo)
- **Secundária**: #0EA5E9 (Sky Blue - confiança)
- **Fundo**: #F8FAFC (Slate 50 - muito claro, evita cansaço visual)
- **Cartões/Superfícies**: #FFFFFF (Branco puro)
- **Texto**: #1E293B (Slate 800 - legibilidade alta), #64748B (Slate 500 - secundário)
- **Acento/Erro**: #EF4444 (Vermelho suave)
- **Sucesso**: #10B981 (Esmeralda)

### Tipografia
- **Fonte Principal**: Inter ou Plus Jakarta Sans (Moderno, limpo).
- **Pesos**: Regular (400) para corpo, Medium (500) para labels, Bold (700) para títulos.

### Componentes Chave
- **Sidebar**: Navegação vertical fixa à esquerda, cor escura ou clara com destaque na cor primária.
- **Cards**: Sombras suaves (`shadow-sm`), bordas arredondadas (`rounded-xl`).
- **Botões**: Arredondados, cor primária sólida para ações principais.
- **Tabelas**: Limpas, com linhas divisórias sutis.

### Imagens para Gerar
1. **nexlaure-logo.png**: Logo minimalista para "Nexlaure", talvez envolvendo uma folha, cérebro estilizado ou formas abstratas suaves. (Estilo: vector, flat, teal color)
2. **dashboard-welcome-calm.jpg**: Imagem de fundo ou destaque para o dashboard, mostrando um consultório moderno e aconchegante ou arte abstrata calmante. (Estilo: photorealistic, bright, soft lighting)
3. **empty-state-patients.png**: Ilustração para quando não houver pacientes cadastrados. (Estilo: minimal flat illustration, soft colors)
4. **empty-state-calendar.png**: Ilustração para agenda vazia. (Estilo: minimal flat illustration)
5. **avatar-placeholder-1.png**: Avatar genérico amigável. (Estilo: 3d render or flat icon)

---

## Tarefas de Desenvolvimento

1. **Setup & Estrutura**
   - [ ] Configurar rotas (React Router) e Layout Principal (Sidebar + Header).
   - [ ] Criar contexto ou mock data para pacientes e agendamentos.

2. **Geração de Imagens**
   - [ ] Gerar logo e assets visuais com `ImageCreator`.

3. **Dashboard (Index.tsx)**
   - [ ] Cards de métricas (Pacientes Ativos, Sessões Hoje, Faturamento Mês).
   - [ ] Gráfico simples de atendimentos (semana).
   - [ ] Lista de próximas sessões.

4. **Prontuário de Pacientes (Patients.tsx & PatientDetails.tsx)**
   - [ ] Lista de pacientes com busca e filtros.
   - [ ] Modal/Página de cadastro de paciente.
   - [ ] Perfil do paciente: Dados pessoais, Histórico, Anotações de sessões (Evolução).

5. **Agenda (Calendar.tsx)**
   - [ ] Visualização de calendário (mensal/semanal).
   - [ ] Agendar nova sessão.

6. **Financeiro (Financial.tsx)**
   - [ ] Tabela de transações (Entradas/Saídas).
   - [ ] Resumo financeiro.

7. **Relatórios e Configurações**
   - [ ] Página simples de relatórios.
   - [ ] Página de configurações de perfil.

8. **Refinamento**
   - [ ] Verificar responsividade.
   - [ ] Checar contrastes e acessibilidade.