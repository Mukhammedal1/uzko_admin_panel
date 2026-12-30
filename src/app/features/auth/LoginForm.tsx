"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/router";

import { BaseInputPassword } from "@/component/base/input/BaseInputPassword";
import { BaseInputPhone } from "@/component/base/input/BaseInputPhone";
import { Button } from "@/component/ui/button";
import { UZ_PHONE_PREFIX } from "@/constants/common/phone.constants";
import { LAYOUT_HOME_PATH } from "@/constants/layout/layout.constants";
import { useZodForm } from "@/plugins/react-hook-form";
import { useSignInMutation } from "@/rest/query/auth/auth.query";
import {
  formatUzPhoneDigits,
  parseUzPhoneInput,
  toUzPhoneNumber,
} from "@/utils/phone";
import { loginSchema } from "@/validate/auth/login.zod";

export function LoginForm() {
  const t = useTranslations("auth");
  const tValidation = useTranslations("validation");
  const router = useRouter();
  const signIn = useSignInMutation();
  const form = useZodForm(loginSchema, {
    defaultValues: { phone_number: "", password: "" },
  });
  const values = form.watch();
  const errors = form.formState.errors;

  const submit = form.handleSubmit((data) =>
    signIn.mutate(
      {
        phone_number: toUzPhoneNumber(data.phone_number),
        password: data.password,
      },
      { onSuccess: () => router.replace(LAYOUT_HOME_PATH) },
    ),
  );

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={submit}>
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <BaseInputPhone
        id="phone"
        label={t("phone")}
        prefix={UZ_PHONE_PREFIX}
        required
        autoComplete="username"
        value={values.phone_number}
        format={formatUzPhoneDigits}
        parse={parseUzPhoneInput}
        error={errors.phone_number ? tValidation("phone") : undefined}
        onChange={(value) =>
          form.setValue("phone_number", value, {
            shouldValidate: form.formState.isSubmitted,
          })
        }
      />
      <BaseInputPassword
        id="password"
        label={t("password")}
        showLabel={t("show")}
        hideLabel={t("hide")}
        required
        autoComplete="current-password"
        value={values.password}
        error={errors.password ? tValidation("required") : undefined}
        onChange={(value) =>
          form.setValue("password", value, {
            shouldValidate: form.formState.isSubmitted,
          })
        }
      />
      <Button type="submit" className="h-10" disabled={signIn.isPending}>
        {t("submit")}
      </Button>
    </form>
  );
}
