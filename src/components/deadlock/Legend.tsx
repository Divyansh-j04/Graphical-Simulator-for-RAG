export function Legend() {
  return (
    <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
      <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Legend</p>
      <div className="flex flex-col gap-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-process border border-process-border" />
          <span className="text-foreground">Process</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-resource border border-resource-border" />
          <span className="text-foreground">Resource</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <div className="w-6 h-0.5 bg-edge" />
            <div className="w-0 h-0 border-l-4 border-t-2 border-b-2 border-l-edge border-t-transparent border-b-transparent" />
          </div>
          <span className="text-foreground">Request / Allocation</span>
        </div>
      </div>
    </div>
  );
}
