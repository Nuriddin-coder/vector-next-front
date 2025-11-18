interface TooltipButtonProps {
    onClick: () => void;
    icon: React.ReactNode;
    tooltip: string;
    disabled?: boolean;
    className?: string;
}

export const TooltipButton: React.FC<TooltipButtonProps> = (props) => {
  const { onClick, icon, tooltip, disabled = false, className = "" } = props;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`group relative p-3 text-white hover:bg-white/20 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 ${className}`}
      title={tooltip} // Fallback for non-hover devices
    >
      {icon}
      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
        {tooltip}
      </div>
    </button>
  );
};
