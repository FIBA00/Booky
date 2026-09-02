export default function EmptyState({
  title = "Nothing here yet",
  text = "When new information arrives, you will see it here.",
  icon: Icon = Inbox,
  action,
}) {
  return (
    <div className="rounded-2xl border border-dashed border-ink/20 bg-white/45 p-10 text-center">
      <Icon className="mx-auto mb-4 text-library" size={28} />
      <h3 className="display text-2xl">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-ink/60">
        {text}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
