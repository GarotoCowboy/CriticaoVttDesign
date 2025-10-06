import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { 
  Dice1, 
  MapPin, 
  Users, 
  BookOpen, 
  Settings, 
  LogOut, 
  Plus,
  Calendar,
  Edit,
  UserPlus,
  MessageCircle,
  Target,
  Clock,
  Star,
  Sword,
  Shield
} from "lucide-react";

interface DashboardProps {
  user: { name: string; email: string };
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

interface Player {
  id: string;
  name: string;
  character: string;
  level: number;
  class: string;
  avatar?: string;
}

interface Table {
  id: string;
  name: string;
  system: string;
  nextSession: string;
  players: Player[];
  status: 'active' | 'planning' | 'paused';
}

export function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  const [selectedTable, setSelectedTable] = useState<string>('table-1');
  
  // Mock data
  const tables: Table[] = [
    {
      id: 'table-1',
      name: 'A Lenda dos Cristais Perdidos',
      system: 'D&D 5e',
      nextSession: '2025-10-12T19:00:00',
      status: 'active',
      players: [
        { id: '1', name: 'Ana Silva', character: 'Lyra Ventolâmina', level: 5, class: 'Ranger', avatar: 'AS' },
        { id: '2', name: 'Carlos Santos', character: 'Thorek Martelo de Ferro', level: 5, class: 'Guerreiro', avatar: 'CS' },
        { id: '3', name: 'Marina Costa', character: 'Seraphina', level: 4, class: 'Clériga', avatar: 'MC' },
        { id: '4', name: 'João Oliveira', character: 'Zephyr', level: 5, class: 'Ladino', avatar: 'JO' }
      ]
    },
    {
      id: 'table-2',
      name: 'Cyberpunk 2087',
      system: 'Cyberpunk Red',
      nextSession: '2025-10-15T20:30:00',
      status: 'planning',
      players: [
        { id: '5', name: 'Pedro Lima', character: 'Jack Wire', level: 3, class: 'Netrunner', avatar: 'PL' },
        { id: '6', name: 'Sofia Ferreira', character: 'Nova Steel', level: 3, class: 'Solo', avatar: 'SF' }
      ]
    }
  ];
  
  const currentTable = tables.find(table => table.id === selectedTable) || tables[0];
  
  const campaignEntries = [
    {
      date: '2025-10-06',
      title: 'Descoberta do Templo Antigo',
      content: 'O grupo descobriu as ruínas de um templo élfico antigo. Encontraram pistas sobre a localização do primeiro cristal.'
    },
    {
      date: '2025-09-29',
      title: 'Emboscada dos Goblins',
      content: 'Combate épico contra uma emboscada de goblins na Floresta Sombria. Thorek quase morreu, mas Seraphina o salvou.'
    },
    {
      date: '2025-09-22',
      title: 'Chegada em Pedraverde',
      content: 'O grupo chegou à cidade de Pedraverde. Conheceram o sábio Eldarin que lhes contou sobre os cristais perdidos.'
    }
  ];
  
  const nextMissions = [
    'Explorar o Templo dos Cristais',
    'Decifrar as runas élficas encontradas',
    'Encontrar o primeiro cristal da série',
    'Investigar a conexão com o culto sombrio'
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-80 bg-muted/20 border-r border-accent/30 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-accent/30">
          <div className="flex items-center space-x-2 mb-4">
            <Dice1 className="w-6 h-6 text-primary" />
            <span className="font-bold text-foreground">RPG Master</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarFallback className="bg-primary text-primary-foreground">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-foreground">{user.name}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
        </div>
        
        {/* Tables List */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-foreground">Minhas Mesas</h3>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            {tables.map((table) => (
              <button
                key={table.id}
                onClick={() => setSelectedTable(table.id)}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  selectedTable === table.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-accent'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{table.name}</p>
                    <p className={`text-xs ${
                      selectedTable === table.id 
                        ? 'text-primary-foreground/70' 
                        : 'text-muted-foreground'
                    }`}>
                      {table.system}
                    </p>
                  </div>
                  <Badge variant={table.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                    {table.status === 'active' ? 'Ativa' : table.status === 'planning' ? 'Planejando' : 'Pausada'}
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <Separator className="mx-4" />
        
        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent">
              <MapPin className="w-4 h-4 mr-3" />
              Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent">
              <Dice1 className="w-4 h-4 mr-3" />
              Minhas Mesas
            </Button>
            <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent">
              <Users className="w-4 h-4 mr-3" />
              Personagens
            </Button>
            <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent">
              <BookOpen className="w-4 h-4 mr-3" />
              Biblioteca
            </Button>
            <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent">
              <Settings className="w-4 h-4 mr-3" />
              Configurações
            </Button>
          </div>
        </nav>
        
        {/* Logout Button */}
        <div className="p-4 border-t border-accent/30">
          <Button 
            variant="ghost" 
            onClick={onLogout}
            className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-accent"
          >
            <LogOut className="w-4 h-4 mr-3" />
            Sair
          </Button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-screen">
          <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Mesa: {currentTable.name}</h1>
                <p className="text-muted-foreground">Sistema: {currentTable.system}</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="border-accent/30 hover:bg-accent">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar Mesa
                </Button>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Convidar Jogadores
                </Button>
              </div>
            </div>
            
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-accent border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Próxima Sessão</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {formatDate(currentTable.nextSession)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-accent border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Jogadores Ativos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-primary" />
                    <p className="font-semibold text-foreground">
                      {currentTable.players.length} Jogadores
                    </p>
                  </div>
                  <div className="flex -space-x-2 mt-2">
                    {currentTable.players.slice(0, 4).map((player) => (
                      <Avatar key={player.id} className="w-8 h-8 border-2 border-background">
                        <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">
                          {player.avatar}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-accent border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Status da Campanha</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <Target className="w-5 h-5 text-primary" />
                    <p className="font-semibold text-foreground">Em Andamento</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Capítulo 3: A Busca pelos Cristais
                  </p>
                </CardContent>
              </Card>
            </div>
            
            {/* Players List */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Jogadores e Personagens</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentTable.players.map((player) => (
                    <div key={player.id} className="flex items-center space-x-4 p-4 bg-accent/50 rounded-lg">
                      <Avatar>
                        <AvatarFallback className="bg-secondary text-secondary-foreground">
                          {player.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{player.name}</p>
                        <p className="text-sm text-muted-foreground">{player.character}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <div className="flex items-center space-x-1">
                            <Shield className="w-3 h-3 text-primary" />
                            <span className="text-xs text-muted-foreground">{player.class}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-primary" />
                            <span className="text-xs text-muted-foreground">Nível {player.level}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Campaign Diary and Next Missions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Campaign Diary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5" />
                    <span>Diário de Campanha</span>
                  </CardTitle>
                  <CardDescription>
                    Últimos acontecimentos importantes da aventura
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {campaignEntries.map((entry, index) => (
                      <div key={index} className="border-l-2 border-primary/20 pl-4 pb-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span className="text-sm text-muted-foreground">{entry.date}</span>
                        </div>
                        <h4 className="font-medium text-foreground mb-1">{entry.title}</h4>
                        <p className="text-sm text-muted-foreground">{entry.content}</p>
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full mt-4 border-accent/30 hover:bg-accent">
                    <Plus className="w-4 h-4 mr-2" />
                    Nova Entrada
                  </Button>
                </CardContent>
              </Card>
              
              {/* Next Missions */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5" />
                      <span>Próximas Missões</span>
                    </CardTitle>
                    <CardDescription>
                      Objetivos para as próximas sessões
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {nextMissions.map((mission, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-accent/50 rounded-lg">
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">{index + 1}</span>
                          </div>
                          <span className="text-sm text-foreground">{mission}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button variant="outline" className="w-full mt-4 border-accent/30 hover:bg-accent">
                      <Plus className="w-4 h-4 mr-2" />
                      Nova Missão
                    </Button>
                  </CardContent>
                </Card>
                
                {/* Quick Chat */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageCircle className="w-5 h-5" />
                      <span>Chat da Mesa</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="flex space-x-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">AS</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm"><span className="font-medium">Ana:</span> Pessoal, consegui pesquisar sobre as runas!</p>
                          <span className="text-xs text-muted-foreground">há 2 horas</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">CS</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm"><span className="font-medium">Carlos:</span> Ótimo! Vai ajudar muito na próxima sessão.</p>
                          <span className="text-xs text-muted-foreground">há 1 hora</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <input 
                        type="text" 
                        placeholder="Digite sua mensagem..."
                        className="flex-1 px-3 py-2 bg-input-background border border-accent/30 rounded-lg text-sm"
                      />
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        Enviar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}