"use client";

import { FC, useCallback } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";

import { TLocale } from "@/types";
import { localesData } from "@/constants";
import { usePathname, useRouter } from "@/components";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@nextui-org/react";

/// Icon's :
import { LangIcon } from "@/assets/icons/lang-icon";
import { ChevronBlueDown } from "@/assets/icons/chevron-blue-down";

interface ILocaleSwitcher {
  className?: string;
}

export const LocaleSwitcher: FC<ILocaleSwitcher> = ({ className }) => {
  const router = useRouter();
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams().toString();

  const pathnameWithParams = searchParams?.length
    ? `${pathname}?${searchParams}`
    : pathname;

  const handleChange = (locale: TLocale) => {
    router.replace(pathnameWithParams, { locale });
  };

  return (
    <Dropdown className="drop-shadow-2xl w-1/2">
      <DropdownTrigger>
        <span className="flex items-center gap-x-3 bg-Light_background rounded-[12px] py-2 px-4 cursor-pointer">
          <LangIcon />
          <span className="text-prm text-[14px] xlg:text-[16px]">
            {localesData.find((item) => item.value === locale)?.label}
          </span>
          <ChevronBlueDown />
        </span>
      </DropdownTrigger>
      <DropdownMenu>
        {localesData.map((item) => (
          <DropdownItem
            onClick={() => handleChange(item.value)}
            key={item.value}
            value={item.value}
            color="primary"
          >
            {item.label} ({item.see})
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
    // <Select
    //   size="sm"
    //   placeholder="Select"
    //   classNames={{
    //     base: `max-w-[100px] ${className}`,
    //     popoverContent: 'w-min',
    //     value: 'text-sm font-medium',
    //     trigger: 'bg-transparent shadow-none',
    //   }}
    //   aria-label="language-switch"
    //   onChange={({target: {value}}) => handleChange(value as TLocale)}
    //   defaultSelectedKeys={[locale]}>
    //   {localesData.map(item => (
    //     <SelectItem key={item.value} value={item.value} color="primary">
    //       {item.label}
    //     </SelectItem>
    //   ))}
    // </Select>
  );
};
