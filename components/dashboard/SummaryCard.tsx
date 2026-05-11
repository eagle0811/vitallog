import Card from '@/components/ui/Card';

interface SummaryCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext?: string;
  color?: string;
}

export default function SummaryCard({
  icon,
  label,
  value,
  subtext,
}: SummaryCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-primary-light p-2">{icon}</div>
        <div className="flex-1">
          <p className="text-xs text-muted">{label}</p>
          <p className="text-lg font-bold text-foreground">{value}</p>
          {subtext && <p className="text-xs text-muted">{subtext}</p>}
        </div>
      </div>
    </Card>
  );
}
