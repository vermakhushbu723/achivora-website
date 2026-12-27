import type { CSSProperties, ReactElement } from 'react';
import {
  AppWindow as AppWindowGlyph,
  Atom as AtomGlyph,
  Award as AwardGlyph,
  Bike as BikeGlyph,
  Bot as BotGlyph,
  Boxes as BoxesGlyph,
  Brain as BrainGlyph,
  Briefcase as BriefcaseGlyph,
  Building as BuildingGlyph,
  Building2 as Building2Glyph,
  CalendarDays as CalendarDaysGlyph,
  Car as CarGlyph,
  Check as CheckGlyph,
  CheckCircle2 as CheckCircle2Glyph,
  Clapperboard as ClapperboardGlyph,
  Clock as ClockGlyph,
  Cloud as CloudGlyph,
  Code as CodeGlyph,
  Code2 as Code2Glyph,
  Cpu as CpuGlyph,
  CreditCard as CreditCardGlyph,
  Database as DatabaseGlyph,
  Dumbbell as DumbbellGlyph,
  Factory as FactoryGlyph,
  FileText as FileTextGlyph,
  Files as FilesGlyph,
  Filter as FilterGlyph,
  Fuel as FuelGlyph,
  Gamepad2 as Gamepad2Glyph,
  Gem as GemGlyph,
  GitBranch as GitBranchGlyph,
  Globe as GlobeGlyph,
  GraduationCap as GraduationCapGlyph,
  HardHat as HardHatGlyph,
  Heart as HeartGlyph,
  HeartHandshake as HeartHandshakeGlyph,
  HeartPulse as HeartPulseGlyph,
  Landmark as LandmarkGlyph,
  Layout as LayoutGlyph,
  LayoutDashboard as LayoutDashboardGlyph,
  Link as LinkGlyph,
  Mail as MailGlyph,
  MapPin as MapPinGlyph,
  Megaphone as MegaphoneGlyph,
  MessageCircle as MessageCircleGlyph,
  Palette as PaletteGlyph,
  PenLine as PenLineGlyph,
  PenTool as PenToolGlyph,
  Phone as PhoneGlyph,
  Pill as PillGlyph,
  Plane as PlaneGlyph,
  Plug as PlugGlyph,
  Radio as RadioGlyph,
  Rocket as RocketGlyph,
  Scale as ScaleGlyph,
  Search as SearchGlyph,
  Server as ServerGlyph,
  Share2 as Share2Glyph,
  Shield as ShieldGlyph,
  ShieldCheck as ShieldCheckGlyph,
  Shirt as ShirtGlyph,
  ShoppingBasket as ShoppingBasketGlyph,
  ShoppingCart as ShoppingCartGlyph,
  Smartphone as SmartphoneGlyph,
  Sparkles as SparklesGlyph,
  Sprout as SproutGlyph,
  Star as StarGlyph,
  Stethoscope as StethoscopeGlyph,
  Store as StoreGlyph,
  Target as TargetGlyph,
  TrendingUp as TrendingUpGlyph,
  Trophy as TrophyGlyph,
  Truck as TruckGlyph,
  UploadCloud as UploadCloudGlyph,
  User as UserGlyph,
  UserCog as UserCogGlyph,
  Users as UsersGlyph,
  UtensilsCrossed as UtensilsCrossedGlyph,
  Wallet as WalletGlyph,
  Workflow as WorkflowGlyph,
  Wrench as WrenchGlyph,
  Zap as ZapGlyph,
  type LucideIcon,
} from 'lucide-react';

const GLYPHS: Record<string, LucideIcon> = {
  AppWindow: AppWindowGlyph,
  Atom: AtomGlyph,
  Award: AwardGlyph,
  Bike: BikeGlyph,
  Bot: BotGlyph,
  Boxes: BoxesGlyph,
  Brain: BrainGlyph,
  Briefcase: BriefcaseGlyph,
  Building: BuildingGlyph,
  Building2: Building2Glyph,
  CalendarDays: CalendarDaysGlyph,
  Car: CarGlyph,
  Check: CheckGlyph,
  CheckCircle2: CheckCircle2Glyph,
  Clapperboard: ClapperboardGlyph,
  Clock: ClockGlyph,
  Cloud: CloudGlyph,
  Code: CodeGlyph,
  Code2: Code2Glyph,
  Cpu: CpuGlyph,
  CreditCard: CreditCardGlyph,
  Database: DatabaseGlyph,
  Dumbbell: DumbbellGlyph,
  Factory: FactoryGlyph,
  FileText: FileTextGlyph,
  Files: FilesGlyph,
  Filter: FilterGlyph,
  Fuel: FuelGlyph,
  Gamepad2: Gamepad2Glyph,
  Gem: GemGlyph,
  GitBranch: GitBranchGlyph,
  Globe: GlobeGlyph,
  GraduationCap: GraduationCapGlyph,
  HardHat: HardHatGlyph,
  Heart: HeartGlyph,
  HeartHandshake: HeartHandshakeGlyph,
  HeartPulse: HeartPulseGlyph,
  Landmark: LandmarkGlyph,
  Layout: LayoutGlyph,
  LayoutDashboard: LayoutDashboardGlyph,
  Link: LinkGlyph,
  Mail: MailGlyph,
  MapPin: MapPinGlyph,
  Megaphone: MegaphoneGlyph,
  MessageCircle: MessageCircleGlyph,
  Palette: PaletteGlyph,
  PenLine: PenLineGlyph,
  PenTool: PenToolGlyph,
  Phone: PhoneGlyph,
  Pill: PillGlyph,
  Plane: PlaneGlyph,
  Plug: PlugGlyph,
  Radio: RadioGlyph,
  Rocket: RocketGlyph,
  Scale: ScaleGlyph,
  Search: SearchGlyph,
  Server: ServerGlyph,
  Share2: Share2Glyph,
  Shield: ShieldGlyph,
  ShieldCheck: ShieldCheckGlyph,
  Shirt: ShirtGlyph,
  ShoppingBasket: ShoppingBasketGlyph,
  ShoppingCart: ShoppingCartGlyph,
  Smartphone: SmartphoneGlyph,
  Sparkles: SparklesGlyph,
  Sprout: SproutGlyph,
  Star: StarGlyph,
  Stethoscope: StethoscopeGlyph,
  Store: StoreGlyph,
  Target: TargetGlyph,
  TrendingUp: TrendingUpGlyph,
  Trophy: TrophyGlyph,
  Truck: TruckGlyph,
  UploadCloud: UploadCloudGlyph,
  User: UserGlyph,
  UserCog: UserCogGlyph,
  Users: UsersGlyph,
  UtensilsCrossed: UtensilsCrossedGlyph,
  Wallet: WalletGlyph,
  Workflow: WorkflowGlyph,
  Wrench: WrenchGlyph,
  Zap: ZapGlyph,
};

export interface BrandIconProps {
  className?: string;
  style?: CSSProperties;
  [prop: string]: unknown;
}

export type BrandIconComponent = (props: BrandIconProps) => ReactElement;

/**
 * The site's one icon set: line glyphs with a single stroke weight, in the
 * brand green unless the call site sets its own text colour. Looked up by
 * name so the data files can reference icons as strings.
 */
export function BrandIcon({ name, className = 'h-5 w-5', style }: BrandIconProps & { name: string }) {
  const Glyph = GLYPHS[name] ?? SparklesGlyph;
  const colour = /(^|\s)text-/.test(className) ? '' : 'text-primary';
  return (
    <Glyph className={`shrink-0 ${colour} ${className}`} style={style} strokeWidth={1.75} aria-hidden="true" focusable="false" />
  );
}

const cache: Record<string, BrandIconComponent> = {};

/** Component for a name, stable across renders. */
export function brandIcon(name: string): BrandIconComponent {
  return (cache[name] ??= (props: BrandIconProps) => <BrandIcon name={name} className={props.className} style={props.style} />);
}

export const Award = brandIcon('Award');
export const Briefcase = brandIcon('Briefcase');
export const CalendarDays = brandIcon('CalendarDays');
export const CheckCircle2 = brandIcon('CheckCircle2');
export const Clock = brandIcon('Clock');
export const Database = brandIcon('Database');
export const FileText = brandIcon('FileText');
export const Heart = brandIcon('Heart');
export const Mail = brandIcon('Mail');
export const MapPin = brandIcon('MapPin');
export const MessageCircle = brandIcon('MessageCircle');
export const Phone = brandIcon('Phone');
export const Rocket = brandIcon('Rocket');
export const Server = brandIcon('Server');
export const Shield = brandIcon('Shield');
export const ShieldCheck = brandIcon('ShieldCheck');
export const Star = brandIcon('Star');
export const Target = brandIcon('Target');
export const TrendingUp = brandIcon('TrendingUp');
export const Users = brandIcon('Users');
