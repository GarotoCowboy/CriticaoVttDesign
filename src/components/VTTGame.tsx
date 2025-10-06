import { useState, useRef, useCallback } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  ArrowLeft,
  Brush,
  Ruler,
  Dice1,
  MessageCircle,
  Image,
  Music,
  Users,
  FileText,
  Settings,
  ChevronDown,
  Upload,
  Mic,
  Send,
  Volume2,
  VolumeX,
  Eye,
  EyeOff
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface VTTGameProps {
  user: { name: string; email: string };
  tableId: string;
  onNavigate: (page: string) => void;
}

interface Scene {
  id: string;
  name: string;
  thumbnail: string;
  mapImage: string;
}

interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  message: string;
  timestamp: string;
  type: 'message' | 'dice' | 'system';
}

export function VTTGame({ user, tableId, onNavigate }: VTTGameProps) {
  const [selectedTool, setSelectedTool] = useState<'select' | 'draw' | 'measure' | null>(null);
  const [currentScene, setCurrentScene] = useState('scene-1');
  const [sidebarView, setSidebarView] = useState<'chat' | 'images' | 'music' | 'characters' | 'handouts' | 'settings'>('chat');
  const [chatMessage, setChatMessage] = useState('');
  const [drawingMode, setDrawingMode] = useState(false);
  const [measurementMode, setMeasurementMode] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawingPaths, setDrawingPaths] = useState<any[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [measurementStart, setMeasurementStart] = useState<{x: number, y: number} | null>(null);
  const [measurementEnd, setMeasurementEnd] = useState<{x: number, y: number} | null>(null);
  const [measurementDistance, setMeasurementDistance] = useState<number>(0);

  // Mock data
  const scenes: Scene[] = [
    {
      id: 'scene-1',
      name: 'Floresta Sombria',
      thumbnail: 'https://images.unsplash.com/photo-1593410733607-4fe72c8f3f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBwYXRoJTIwZmFudGFzeXxlbnwxfHx8fDE3NTk3NjMxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      mapImage: 'https://images.unsplash.com/photo-1593410733607-4fe72c8f3f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBwYXRoJTIwZmFudGFzeXxlbnwxfHx8fDE3NTk3NjMxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 'scene-2',
      name: 'Taverna do Dragão',
      thumbnail: 'https://images.unsplash.com/photo-1746701905946-f1babf656914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMHRhdmVybiUyMGludGVyaW9yfGVufDF8fHx8MTc1OTc0MzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      mapImage: 'https://images.unsplash.com/photo-1746701905946-f1babf656914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMHRhdmVybiUyMGludGVyaW9yfGVufDF8fHx8MTc1OTc0MzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 'scene-3',
      name: 'Masmorras Antigas',
      thumbnail: 'https://images.unsplash.com/photo-1677295922463-147d7f2f718c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFwJTIwZHVuZ2VvbnxlbnwxfHx8fDE3NTk3NjMxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      mapImage: 'https://images.unsplash.com/photo-1677295922463-147d7f2f718c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFwJTIwZHVuZ2VvbnxlbnwxfHx8fDE3NTk3NjMxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const chatMessages: ChatMessage[] = [
    {
      id: '1',
      user: 'Sistema',
      avatar: 'S',
      message: 'Ana Silva entrou na sessão',
      timestamp: '19:05',
      type: 'system'
    },
    {
      id: '2',
      user: 'Ana Silva',
      avatar: 'AS',
      message: 'Oi pessoal! Pronta para a aventura!',
      timestamp: '19:06',
      type: 'message'
    },
    {
      id: '3',
      user: 'Carlos Santos',
      avatar: 'CS',
      message: 'Vamos derrotar esses goblins!',
      timestamp: '19:07',
      type: 'message'
    },
    {
      id: '4',
      user: 'Ana Silva',
      avatar: 'AS',
      message: 'Rolou 1d20+5 para Percepção: 16',
      timestamp: '19:08',
      type: 'dice'
    }
  ];

  const currentSceneData = scenes.find(scene => scene.id === currentScene) || scenes[0];

  const handleToolSelect = (tool: 'select' | 'draw' | 'measure') => {
    setSelectedTool(selectedTool === tool ? null : tool);
    setDrawingMode(tool === 'draw');
    setMeasurementMode(tool === 'measure');
  };

  const rollDice = (sides: number) => {
    const result = Math.floor(Math.random() * sides) + 1;
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      user: user.name,
      avatar: user.name.charAt(0).toUpperCase(),
      message: `Rolou 1d${sides}: ${result}`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      type: 'dice'
    };
    // In a real app, this would be sent to the server
  };

  const sendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        user: user.name,
        avatar: user.name.charAt(0).toUpperCase(),
        message: chatMessage,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        type: 'message'
      };
      setChatMessage('');
      // In a real app, this would be sent to the server
    }
  };

  const calculateDistance = (start: {x: number, y: number}, end: {x: number, y: number}) => {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);
    // Assuming 1 tile = 50px = 1.5m
    const distance = (pixelDistance / 50) * 1.5;
    return Math.round(distance * 10) / 10; // Round to 1 decimal place
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (measurementMode) {
      if (!measurementStart) {
        setMeasurementStart({ x, y });
      } else {
        setMeasurementEnd({ x, y });
        const distance = calculateDistance(measurementStart, { x, y });
        setMeasurementDistance(distance);
      }
    }
  };

  const clearMeasurement = () => {
    setMeasurementStart(null);
    setMeasurementEnd(null);
    setMeasurementDistance(0);
  };

  const sidebarOptions = [
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'images', icon: Image, label: 'Imagens' },
    { id: 'music', icon: Music, label: 'Músicas' },
    { id: 'characters', icon: Users, label: 'Personagens' },
    { id: 'handouts', icon: FileText, label: 'Panfletos' },
    { id: 'settings', icon: Settings, label: 'Configurações' }
  ];

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <div className="h-12 bg-muted/20 border-b border-accent/30 flex items-center px-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate('table-selection')}
          className="mr-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Voltar
        </Button>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" className="flex items-center space-x-2">
              <span>{currentSceneData.name}</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Selecionar Cena</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-3 gap-4 mt-4">
              {scenes.map((scene) => (
                <button
                  key={scene.id}
                  onClick={() => {
                    setCurrentScene(scene.id);
                    clearMeasurement();
                  }}
                  className={`relative overflow-hidden rounded-lg border-2 transition-colors ${
                    currentScene === scene.id 
                      ? 'border-primary' 
                      : 'border-accent/30 hover:border-accent'
                  }`}
                >
                  <ImageWithFallback
                    src={scene.thumbnail}
                    alt={scene.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white font-medium text-sm">{scene.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex-1 flex">
        {/* Left Toolbar */}
        <div className="w-16 bg-muted/20 border-r border-accent/30 flex flex-col items-center py-4 space-y-3">
          <Button
            variant={selectedTool === 'draw' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => handleToolSelect('draw')}
            className="w-12 h-12 p-0"
          >
            <Brush className="w-5 h-5" />
          </Button>
          
          <Button
            variant={selectedTool === 'measure' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => handleToolSelect('measure')}
            className="w-12 h-12 p-0"
          >
            <Ruler className="w-5 h-5" />
          </Button>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="w-12 h-12 p-0">
                <Dice1 className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Rolador de Dados</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-4 gap-3 mt-4">
                {[4, 6, 8, 10, 12, 20, 100].map((sides) => (
                  <Button
                    key={sides}
                    onClick={() => rollDice(sides)}
                    className="h-12"
                    variant="outline"
                  >
                    d{sides}
                  </Button>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Central Map Area */}
        <div className="flex-1 relative">
          <div className="absolute inset-0">
            <ImageWithFallback
              src={currentSceneData.mapImage}
              alt={currentSceneData.name}
              className="w-full h-full object-contain bg-gray-900"
            />
            
            {/* Canvas for drawings and measurements */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full cursor-crosshair"
              onClick={handleCanvasClick}
              style={{ pointerEvents: selectedTool ? 'auto' : 'none' }}
            />
            
            {/* Measurement display */}
            {measurementStart && measurementEnd && (
              <div 
                className="absolute bg-black/70 text-white px-2 py-1 rounded text-sm"
                style={{ 
                  left: (measurementStart.x + measurementEnd.x) / 2,
                  top: (measurementStart.y + measurementEnd.y) / 2 - 20
                }}
              >
                {measurementDistance}m
              </div>
            )}
            
            {/* Clear measurement button */}
            {measurementStart && (
              <Button
                size="sm"
                onClick={clearMeasurement}
                className="absolute bottom-4 left-4"
              >
                Limpar Medição
              </Button>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-muted/20 border-l border-accent/30 flex flex-col">
          {/* Sidebar Navigation */}
          <div className="p-2 border-b border-accent/30">
            <div className="grid grid-cols-3 gap-1">
              {sidebarOptions.map((option) => (
                <Button
                  key={option.id}
                  variant={sidebarView === option.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setSidebarView(option.id as any)}
                  className="flex flex-col items-center gap-1 h-auto p-2"
                >
                  <option.icon className="w-4 h-4" />
                  <span className="text-xs">{option.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Sidebar Content */}
          <div className="flex-1 flex flex-col">
            {sidebarView === 'chat' && (
              <>
                {/* Chat Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="flex space-x-2">
                        <Avatar className="w-6 h-6 flex-shrink-0">
                          <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">
                            {msg.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">{msg.user}</span>
                            <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                            {msg.type === 'dice' && (
                              <Badge variant="secondary" className="text-xs">Dado</Badge>
                            )}
                          </div>
                          <p className={`text-sm mt-1 ${
                            msg.type === 'system' 
                              ? 'text-muted-foreground italic' 
                              : msg.type === 'dice'
                              ? 'text-primary font-medium'
                              : 'text-foreground'
                          }`}>
                            {msg.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Chat Input */}
                <div className="p-4 border-t border-accent/30">
                  <div className="flex items-center space-x-2 mb-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          <Dice1 className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Rolador Avançado</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 mt-4">
                          <Input placeholder="Ex: 2d6+3, 1d20+5" />
                          <Button className="w-full">Rolar</Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button size="sm" variant="outline">
                      <Upload className="w-4 h-4" />
                    </Button>
                    
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setIsRecording(!isRecording)}
                      className={isRecording ? 'bg-red-500 text-white' : ''}
                    >
                      <Mic className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Input
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Digite sua mensagem..."
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      className="flex-1"
                    />
                    <Button size="sm" onClick={sendMessage}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}

            {sidebarView === 'images' && (
              <div className="p-4">
                <h3 className="font-medium mb-4">Biblioteca de Imagens</h3>
                <div className="grid grid-cols-2 gap-2">
                  {scenes.map((scene) => (
                    <div key={scene.id} className="relative">
                      <ImageWithFallback
                        src={scene.thumbnail}
                        alt={scene.name}
                        className="w-full h-20 object-cover rounded"
                      />
                      <p className="text-xs mt-1 truncate">{scene.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sidebarView === 'music' && (
              <div className="p-4">
                <h3 className="font-medium mb-4">Controle de Áudio</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Música Ambiente</span>
                    <Button size="sm" variant="outline">
                      <Volume2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Efeitos Sonoros</span>
                    <Button size="sm" variant="outline">
                      <VolumeX className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {sidebarView === 'characters' && (
              <div className="p-4">
                <h3 className="font-medium mb-4">Personagens na Mesa</h3>
                <div className="space-y-2">
                  {['Ana Silva - Lyra', 'Carlos - Thorek', 'Marina - Seraphina', 'João - Zephyr'].map((character, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm">{character}</span>
                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <EyeOff className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sidebarView === 'handouts' && (
              <div className="p-4">
                <h3 className="font-medium mb-4">Panfletos e Documentos</h3>
                <div className="space-y-2">
                  <div className="p-2 border border-accent/30 rounded">
                    <p className="text-sm font-medium">Mapa da Região</p>
                    <p className="text-xs text-muted-foreground">Documento compartilhado</p>
                  </div>
                  <div className="p-2 border border-accent/30 rounded">
                    <p className="text-sm font-medium">Regras da Casa</p>
                    <p className="text-xs text-muted-foreground">PDF - 2 páginas</p>
                  </div>
                </div>
              </div>
            )}

            {sidebarView === 'settings' && (
              <div className="p-4">
                <h3 className="font-medium mb-4">Configurações da Mesa</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Grid Visível</span>
                    <Button size="sm" variant="outline">Ativar</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Zoom Sincronizado</span>
                    <Button size="sm" variant="outline">Ativar</Button>
                  </div>
                  <Separator />
                  <Button variant="destructive" size="sm" className="w-full">
                    Sair da Mesa
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}