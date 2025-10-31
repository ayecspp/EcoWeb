import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, TrendingUp, Users, Gift } from "lucide-react";
import MetricCard from "@/components/MetricCard";
import QRGenerator from "@/components/QRGenerator";
import DataTable from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";

const mockRewards = [
  { id: 1, code: "RWD-001", points: 100, status: "Activo", uses: 45, type: "Descuento 10%" },
  { id: 2, code: "RWD-002", points: 200, status: "Activo", uses: 28, type: "Descuento 20%" },
  { id: 3, code: "RWD-003", points: 150, status: "Inactivo", uses: 0, type: "Envío gratis" },
];

const statusColors: Record<string, string> = {
  "Activo": "bg-green-500/10 text-green-700 dark:text-green-400",
  "Inactivo": "bg-slate-500/10 text-slate-700 dark:text-slate-400",
};

export default function Points() {
  const columns = [
    { key: 'code', label: 'Código' },
    { key: 'type', label: 'Tipo de Recompensa' },
    { 
      key: 'points', 
      label: 'Puntos',
      render: (value: number) => (
        <div className="flex items-center gap-1">
          <Award className="h-4 w-4 text-primary" />
          <span className="font-semibold">{value}</span>
        </div>
      )
    },
    { 
      key: 'uses', 
      label: 'Usos',
      render: (value: number) => `${value} canjes`
    },
    { 
      key: 'status', 
      label: 'Estado',
      render: (value: string) => (
        <Badge className={statusColors[value] || ""}>{value}</Badge>
      )
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold font-serif text-foreground">Sistema de Puntos</h1>
        <p className="text-muted-foreground mt-2">Gestión de recompensas y códigos QR</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Puntos"
          value="125,430"
          icon={Award}
          subtitle="Distribuidos"
        />
        <MetricCard 
          title="Canjes Realizados"
          value="892"
          icon={Gift}
          trend={{ value: 15, isPositive: true }}
        />
        <MetricCard 
          title="Usuarios Activos"
          value="1,234"
          icon={Users}
        />
        <MetricCard 
          title="Tasa de Conversión"
          value="72%"
          icon={TrendingUp}
          trend={{ value: 5, isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Códigos QR Activos</CardTitle>
              <Button size="sm" onClick={() => console.log('Generate new QR')} data-testid="button-generate-qr">
                Generar Código
              </Button>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns}
                data={mockRewards}
                onEdit={(item) => console.log('Edit reward:', item)}
                onDelete={(item) => console.log('Delete reward:', item)}
              />
            </CardContent>
          </Card>
        </div>

        <div>
          <QRGenerator 
            value="REWARD-RWD001-100PTS"
            title="Código de Validación"
            description="Escanear para validar canje de puntos"
            points={100}
          />
        </div>
      </div>
    </div>
  );
}
