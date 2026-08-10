import {
  Bus,
  Clapperboard,
  HeartPulse,
  PiggyBank,
  Shirt,
  ShoppingBag,
  Sparkles,
  Tv,
  Utensils,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react-native';

const CATEGORY_STYLE: Record<string, { icon: LucideIcon; color: string }> = {
  Comida: { icon: Utensils, color: '#34d399' },
  'Otros Gastos': { icon: ShoppingBag, color: '#94a3b8' },
  Ropa: { icon: Shirt, color: '#a78bfa' },
  Transporte: { icon: Bus, color: '#38bdf8' },
  Entretenimiento: { icon: Clapperboard, color: '#f472b6' },
  Streaming: { icon: Tv, color: '#f472b6' },
  Servicios: { icon: Zap, color: '#fbbf24' },
  Transferencias: { icon: Wrench, color: '#2dd4bf' },
  Salud: { icon: HeartPulse, color: '#fb7185' },
  Salario: { icon: PiggyBank, color: '#34d399' },
  'Otros Ingresos': { icon: Sparkles, color: '#2dd4bf' },
};

const DEFAULT_STYLE = { icon: ShoppingBag, color: '#94a3b8' };

export function getCategoryStyle(name: string | null) {
  if (!name) {
    return DEFAULT_STYLE;
  }
  return CATEGORY_STYLE[name] ?? DEFAULT_STYLE;
}
