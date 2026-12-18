import {
  Activity, Blocks, BookOpen, Bot, Boxes, Building2, Calculator, Cctv, CircleQuestionMark, ClipboardCheck, Cloud, CloudCog, CodeXml, Compass,
  Cpu, CreditCard, Database, Eye, Factory, FlaskConical, Gem, Globe, HardDrive, HardHat, Headset, HeartPulse, House, KeyRound, Landmark, Layers,
  Lightbulb, Lock, MapPinned, MessageCircle, Mic, Newspaper, PenTool, PhoneCall, RefreshCw, Rocket, Scale, ScanLine, Search, Server, ShieldAlert,
  ShieldCheck, ShoppingBag, ShoppingCart, Smartphone, Sparkles, Store, Thermometer, TrendingUp, Truck, Workflow, type LucideIcon,
} from "lucide-react";

const byHref: Record<string, LucideIcon> = {
  "/hardware/on-prem-ai-server/": Server, "/hardware/edge-ai-box/": Cpu, "/hardware/pharma-temperature-logger/": Thermometer,
  "/hardware/rfid-inventory-reader/": ScanLine, "/hardware/ai-call-center-gateway/": PhoneCall, "/hardware/factory-safety-detector/": HardHat,
  "/products/construction-os/": Building2, "/products/retail-os/": ShoppingBag, "/products/telecalling-os/": Headset, "/products/on-prem-os/": HardDrive,
  "/products/cctv-os/": Cctv, "/products/healthcare-os/": HeartPulse, "/products/longevity-os/": Activity, "/products/banking-os/": Landmark,
  "/products/realestate-os/": House, "/products/aml-transaction-monitoring/": ShieldAlert, "/products/compliance-os/": ClipboardCheck,
  "/products/jewelcrm/": Gem, "/products/ai-receptionist/": Bot, "/products/sitetrack/": MapPinned, "/products/quotationbox/": Calculator,
  "/products/labmind/": FlaskConical,
  "/services/ai-strategy/": Compass, "/services/custom-ai-development/": Sparkles, "/services/ai-automation/": Workflow,
  "/services/business-ai-automation/": MessageCircle, "/services/real-estate-ai-agent/": KeyRound, "/services/data-engineering/": Database,
  "/services/cloud-transformation/": Cloud, "/services/ai-governance/": ShieldCheck, "/services/product-engineering/": CodeXml,
  "/services/managed-ai-operations/": RefreshCw, "/services/managed-cloud-operations/": CloudCog, "/services/geo-optimization/": Search,
  "/services/ai-agents/": Bot, "/services/ai-chatbot/": MessageCircle, "/services/computer-vision/": Eye, "/services/private-ai/": Lock,
  "/services/software-development/": CodeXml, "/services/web-development/": Globe, "/services/mobile-app-development/": Smartphone,
  "/services/saas-development/": Layers, "/services/mvp-development/": Rocket, "/services/erp-development/": Boxes, "/services/crm-development/": Headset,
  "/services/ecommerce-development/": ShoppingCart, "/services/shopify-development/": Store, "/services/ui-ux-design/": PenTool,
  "/services/legacy-modernization/": RefreshCw, "/services/cloud-devops/": CloudCog,
  "/solutions/voice-ai/": Mic, "/solutions/agentic-workflows/": Workflow, "/solutions/ai-infrastructure/": Server, "/solutions/ai-governance/": Scale,
  "/solutions/continuous-learning/": TrendingUp, "/solutions/enterprise-knowledge/": BookOpen,
  "/industries/construction/": HardHat, "/industries/healthcare/": HeartPulse, "/industries/fintech/": CreditCard, "/industries/banking/": Landmark,
  "/industries/real-estate/": Building2, "/industries/retail/": ShoppingBag, "/industries/contact-centers/": Headset, "/industries/manufacturing/": Factory,
  "/industries/logistics/": Truck, "/industries/technology-saas/": Layers,
  "/use-cases/": Lightbulb, "/insights/": Newspaper, "/technology/": Blocks, "/faqs/": CircleQuestionMark, "/guides/": BookOpen,
};

export function LinkIcon({ href, size = 18 }: { href: string; size?: number }) {
  const Icon = byHref[href] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}

const socialPaths: Record<string, string> = {
  LinkedIn: "M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3.3 8.4h3.4V21H3.3V8.4Zm5.6 0h3.2v1.7h.1c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.2 2.3 4.2 5.3V21h-3.4v-6.6c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V21H8.9V8.4Z",
  Instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.2-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4Zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8Zm6.6-8.8a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z",
  Clutch: "M13.9 2.5h3.3v19h-3.3v-19Zm-2.1 12.1c-.7.6-1.6.9-2.6.9-2.2 0-3.8-1.6-3.8-3.7s1.5-3.6 3.8-3.6c1 0 1.9.3 2.6.9l.5.4 2-2-.5-.5a6.9 6.9 0 0 0-4.6-1.7c-3.9 0-6.7 2.8-6.7 6.5s2.9 6.6 6.7 6.6c1.8 0 3.4-.6 4.6-1.7l.5-.5-2-2-.5.4Z",
  Trustpilot: "M12 1.8l2.6 7.5H22.6l-6.4 4.6 2.5 7.6-6.7-4.7-6.7 4.7 2.5-7.6L1.4 9.3h8L12 1.8Z",
  Crunchbase: "M3 3h18v18H3V3Zm6.1 11.2a1.8 1.8 0 1 1 0-2.6l1.1-1.1a3.4 3.4 0 1 0 0 4.8l-1.1-1.1Zm3.2 2h1.5v-.4a3.1 3.1 0 1 0 0-4.6V7.5h-1.5v8.7Zm3.2-1.1a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Z",
};
export const SocialIcon = ({ name }: { name: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d={socialPaths[name]} /></svg>
);
export const WhatsAppIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.28-.14-1.65-.82-1.9-.91-.26-.1-.44-.14-.63.14-.19.28-.73.91-.89 1.1-.16.19-.33.21-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.47-.63-.48h-.54c-.19 0-.5.07-.76.35-.26.28-1 .98-1 2.38s1.02 2.76 1.17 2.95c.14.19 2.01 3.07 4.88 4.3.68.3 1.21.47 1.63.6.68.22 1.3.19 1.79.12.55-.08 1.65-.67 1.88-1.33.23-.65.23-1.21.16-1.33-.07-.12-.26-.19-.54-.33ZM12.05.5C5.7.5.5 5.7.5 12.05c0 2.05.54 4.05 1.56 5.82L.5 23.5l5.78-1.52a11.5 11.5 0 0 0 5.77 1.55c6.35 0 11.55-5.2 11.55-11.48S18.4.5 12.05.5Zm0 21c-1.77 0-3.5-.48-5.02-1.38l-.36-.21-3.73.98.99-3.63-.24-.37a9.43 9.43 0 0 1-1.19-4.84c0-5.25 4.3-9.55 9.55-9.55 2.55 0 4.95 1 6.76 2.8a9.5 9.5 0 0 1 2.8 6.75c0 5.25-4.3 9.45-9.56 9.45Z" /></svg>
);
