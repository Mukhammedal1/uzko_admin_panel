import { DefaultHeaderTitle } from "@/layouts/default/DefaultHeaderTitle";
import { DefaultLanguageMenu } from "@/layouts/default/DefaultLanguageMenu";
import { DefaultMobileMenu } from "@/layouts/default/DefaultMobileMenu";
import { DefaultThemeButton } from "@/layouts/default/DefaultThemeButton";
import { DefaultUserMenu } from "@/layouts/default/DefaultUserMenu";

export function DefaultHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-background px-3">
      <DefaultMobileMenu />
      <DefaultHeaderTitle />
      <div className="ml-auto flex shrink-0 items-center gap-1.5">
        <DefaultUserMenu />
        <DefaultThemeButton />
        <DefaultLanguageMenu />
      </div>
    </header>
  );
}
