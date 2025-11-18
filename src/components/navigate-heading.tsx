/// Icon's:
import { HomeIcon } from "@/assets/icons/home-icon";

/// Lib's:
import { Link } from "@/components";

/// Type's:
interface NavigateHeadingProps {
  t: (text: string) => string;
  title: string;
}

export const NavigateHeading: React.FC<NavigateHeadingProps> = (props) => {
  const { t, title } = props;

  return (
    <div className="container pt-[100px] pb-[36px] flex items-center gap-x-2">
      <span className="w-[38px] h-[38px] rounded-[12px] bg-Light_background flex items-center justify-center">
        <HomeIcon />
      </span>

      <div className="flex items-center gap-x-[6px]">
        <Link href="/" className="text-Bodytext_color text-[16px] font-Manrope">
          {t("home")}
        </Link>

        <p className="text-Dark_background text-[17px] font-medium">
          / {t(title)}
        </p>
      </div>
    </div>
  );
};
