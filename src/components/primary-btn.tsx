interface PrimaryBtnProps {
  children: React.ReactNode;
  iconRight?: any;
  iconLeft?: any;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}
export const PrimaryBtn: React.FC<PrimaryBtnProps> = (props) => {
  const {
    children,
    iconRight: IconsRight,
    iconLeft: IconsLeft,
    onClick,
    className,
    type,
  } = props;
  return (
    <button
      type={type ? type : "button"}
      onClick={onClick}
      className={`${className} py-[9px] min-w-[130px] px-4 whitespace-nowrap rounded-[24px] bg-prm text-white flex items-center justify-center gap-x-2`}
    >
      {IconsLeft && <IconsLeft />}
      {children}
      {IconsRight && <IconsRight />}
    </button>
  );
};
