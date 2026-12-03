import {
  Activity,
  ChartColumn,
  Clock,
  Cloud,
  Cpu,
  Database,
  Disc,
  FileCheck,
  Gauge,
  Globe,
  House,
  Key,
  Layers,
  LayoutDashboard,
  Lock,
  Monitor,
  Network,
  Radio,
  RefreshCw,
  Shield,
  Terminal,
  TriangleAlert,
  Usb,
  Zap,
} from "lucide-react";
import { SECURITY_FEATURES, type SecurityFeature } from "@/data/securityData";

function FeatureIcon({ name }: { name: SecurityFeature["iconName"] }) {
  const props = { className: "h-5 w-5" };
  switch (name) {
    case "cpu":
      return <Cpu {...props} />;
    case "lock":
      return <Lock {...props} />;
    case "shield":
      return <Shield {...props} />;
    case "triangle-alert":
      return <TriangleAlert {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "key":
      return <Key {...props} />;
    case "refresh-cw":
      return <RefreshCw {...props} />;
    case "terminal":
      return <Terminal {...props} />;
    case "monitor":
      return <Monitor {...props} />;
    case "activity":
      return <Activity {...props} />;
    case "zap":
      return <Zap {...props} />;
    case "file-check":
      return <FileCheck {...props} />;
    case "network":
      return <Network {...props} />;
    case "radio":
      return <Radio {...props} />;
    case "layers":
      return <Layers {...props} />;
    case "disc":
      return <Disc {...props} />;
    case "cloud":
      return <Cloud {...props} />;
    case "gauge":
      return <Gauge {...props} />;
    case "layout-dashboard":
      return <LayoutDashboard {...props} />;
    case "database":
      return <Database {...props} />;
    case "house":
      return <House {...props} />;
    case "usb":
      return <Usb {...props} />;
    case "chart-column":
      return <ChartColumn {...props} />;
    case "clock":
      return <Clock {...props} />;
  }
}

export default function Features() {
  return (
    <section
      id="features"
      className="border-b border-slate-200 bg-slate-50 py-20 text-slate-900"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-3xl border-l-4 border-[#CC0000] pl-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000]">
            Technical Capabilities
          </h2>
          <p className="mt-2 text-3xl font-light text-slate-900 sm:text-4xl">
            Canon IP Security –{" "}
            <span className="font-semibold">Key Features Explained</span>
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
          {SECURITY_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-white p-6 transition-colors duration-200 hover:bg-slate-50/80"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-200 bg-slate-100 text-slate-700">
                  <FeatureIcon name={feature.iconName} />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {feature.title}
                </h3>
              </div>
              <p className="mt-3 pl-14 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
