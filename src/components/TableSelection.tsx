import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { 
  Dice1, 
  MapPin, 
  Users, 
  BookOpen, 
  Settings, 
  LogOut, 
  Plus,
  Calendar,
  Play,
  Crown,
  User
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface TableSelectionProps {
  user: { name: string; email: string };
  onNavigate: (page: string, tableId?: string) => void;
  onLogout: () => void;
}

interface Player {
  id: string;
  name: string;
  character: string;
  avatar?: string;
}

interface Table {
  id: string;
  name: string;
  system: string;
  nextSession: string;
  players: Player[];
  status: 'active' | 'planning' | 'paused';
  role: 'master' | 'player';
  description: string;
  backgroundImage: string;
}

export function TableSelection({ user, onNavigate, onLogout }: TableSelectionProps) {
  // Mock data - mesas em que o usuário participa
  const tables: Table[] = [
    {
      id: 'table-1',
      name: 'A Lenda dos Cristais Perdidos',
      system: 'D&D 5e',
      nextSession: '2025-10-12T19:00:00',
      status: 'active',
      role: 'master',
      description: 'Uma épica jornada através de reinos místicos em busca dos cristais ancestrais que manterão o equilíbrio do mundo.',
      backgroundImage: 'https://images.unsplash.com/photo-1593410733607-4fe72c8f3f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBwYXRoJTIwZmFudGFzeXxlbnwxfHx8fDE3NTk3NjMxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      players: [
        { id: '1', name: 'Ana Silva', character: 'Lyra Ventolâmina', avatar: 'AS' },
        { id: '2', name: 'Carlos Santos', character: 'Thorek Martelo de Ferro', avatar: 'CS' },
        { id: '3', name: 'Marina Costa', character: 'Seraphina', avatar: 'MC' },
        { id: '4', name: 'João Oliveira', character: 'Zephyr', avatar: 'JO' }
      ]
    },
    {
      id: 'table-2',
      name: 'Cyberpunk 2087',
      system: 'Cyberpunk Red',
      nextSession: '2025-10-15T20:30:00',
      status: 'planning',
      role: 'player',
      description: 'No futuro sombrio de Night City, hackers e mercenários lutam por sobrevivência em um mundo dominado por corporações.',
      backgroundImage: 'https://images.unsplash.com/photo-1677295922463-147d7f2f718c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFwJTIwZHVuZ2VvbnxlbnwxfHx8fDE3NTk3NjMxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      players: [
        { id: '5', name: 'Pedro Lima', character: 'Jack Wire', avatar: 'PL' },
        { id: '6', name: 'Sofia Ferreira', character: 'Nova Steel', avatar: 'SF' },
        { id: '7', name: user.name, character: 'Raven Ghost', avatar: user.name.charAt(0).toUpperCase() }
      ]
    },
    {
      id: 'table-3',
      name: 'A Taverna do Dragão Dourado',
      system: 'Pathfinder 2e',
      nextSession: '2025-10-18T19:30:00',
      status: 'active',
      role: 'player',
      description: 'Aventuras começam na famosa taverna onde heróis se encontram para partir em missões perigosas e lucrativas.',
      backgroundImage: 'https://images.unsplash.com/photo-1746701905946-f1babf656914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMHRhdmVybiUyMGludGVyaW9yfGVufDF8fHx8MTc1OTc0MzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      players: [
        { id: '8', name: 'Ricardo Mendes', character: 'Aldric Forjaferro', avatar: 'RM' },
        { id: '9', name: 'Laura Nascimento', character: 'Elara Luaverde', avatar: 'LN' },
        { id: '10', name: user.name, character: 'Kael Sombraluna', avatar: user.name.charAt(0).toUpperCase() }
      ]
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'planning': return 'bg-yellow-500';
      case 'paused': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Ativa';
      case 'planning': return 'Planejando';
      case 'paused': return 'Pausada';
      default: return 'Inativa';
    }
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
        
        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <Button variant="default" className="w-full justify-start bg-primary text-primary-foreground">
              <MapPin className="w-4 h-4 mr-3" />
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
          
          <div className="mt-8">
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => onNavigate('create-table')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Criar Nova Mesa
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
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Minhas Mesas</h1>
            <p className="text-muted-foreground">
              Selecione uma mesa para entrar na sessão de jogo
            </p>
          </div>
          
          {/* Tables Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {tables.map((table) => (
              <Card key={table.id} className="overflow-hidden hover:shadow-lg transition-shadow border-accent/30">
                {/* Card Header with Background Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={table.backgroundImage}
                    alt={`Background for ${table.name}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay with role badge */}
                  <div className="absolute top-4 right-4">
                    <Badge 
                      className={`${
                        table.role === 'master' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-secondary text-secondary-foreground'
                      } font-medium`}
                    >
                      {table.role === 'master' ? (
                        <>
                          <Crown className="w-3 h-3 mr-1" />
                          MESTRE
                        </>
                      ) : (
                        <>
                          <User className="w-3 h-3 mr-1" />
                          JOGADOR
                        </>
                      )}
                    </Badge>
                  </div>
                  
                  {/* Status indicator */}
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(table.status)}`} />
                      <Badge variant="secondary" className="text-xs">
                        {getStatusText(table.status)}
                      </Badge>
                    </div>
                  </div>
                  
                  {/* Gradient overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{table.name}</CardTitle>
                      <CardDescription className="mt-1">
                        Sistema: <span className="font-medium">{table.system}</span>
                      </CardDescription>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {table.description}
                  </p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Next Session */}
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Próxima sessão:</span>
                    <span className="font-medium text-foreground">
                      {formatDate(table.nextSession)}
                    </span>
                  </div>
                  
                  {/* Players */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Jogadores</span>
                      <span className="text-sm font-medium text-foreground">
                        {table.players.length}
                      </span>
                    </div>
                    
                    <div className="flex -space-x-2">
                      {table.players.slice(0, 5).map((player) => (
                        <Avatar key={player.id} className="w-8 h-8 border-2 border-background">
                          <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">
                            {player.avatar}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {table.players.length > 5 && (
                        <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                          <span className="text-xs text-muted-foreground">
                            +{table.players.length - 5}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Enter Button */}
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={() => onNavigate('vtt-game', table.id)}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Entrar na Mesa
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Empty State for no tables */}
          {tables.length === 0 && (
            <div className="text-center py-16">
              <Dice1 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Nenhuma mesa encontrada
              </h3>
              <p className="text-muted-foreground mb-6">
                Crie sua primeira mesa ou peça para ser convidado para uma mesa existente.
              </p>
              <Button 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => onNavigate('create-table')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Criar Nova Mesa
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}