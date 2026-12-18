import { AlertCircle, ArrowUpRight, CheckCircle2, CircleDot, Clock, FileText } from "lucide-react";

const TAG_MAP = {
  waiting_client: { label: "Waiting on client", Icon: ArrowUpRight },
  waiting_us: { label: "Waiting on us", Icon: CircleDot },
  overdue: { label: "Overdue", Icon: AlertCircle },
  in_progress: { label: "In progress", Icon: Clock },
  approved: { label: "Approved", Icon: CheckCircle2 },
  paid: { label: "Paid", Icon: CheckCircle2 },
  scheduled: { label: "Scheduled", Icon: Clock },
  open: { label: "Open", Icon: CircleDot },
  draft: { label: "Draft", Icon: FileText },
};

const TONE_CLASS = {
  waiting_client: "waiting_client",
  waiting_us: "waiting_us",
  overdue: "overdue",
  approved: "approved",
  paid: "approved",
  in_progress: "in_progress",
  scheduled: "scheduled",
  open: "open",
  draft: "draft",
};

export default function StatusTag({ status, label }) {
  const meta = TAG_MAP[status] || { label: status, Icon: CircleDot };
  const tone = TONE_CLASS[status] || "draft";
  const Icon = meta.Icon;

  return (
    <span className={`ds-tag ds-tag-${tone}`}>
      <Icon size={12} aria-hidden="true" />
      <span>{label || meta.label}</span>
    </span>
  );
}
