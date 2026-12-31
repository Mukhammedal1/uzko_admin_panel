"use client";

import { useTranslations } from "next-intl";

import { BaseInputPassword } from "@/component/base/input/BaseInputPassword";
import { BaseInputPhone } from "@/component/base/input/BaseInputPhone";
import { Button } from "@/component/ui/button";
import { Checkbox } from "@/component/ui/checkbox";
import { DialogFooter } from "@/component/ui/dialog";
import { UZ_PHONE_PREFIX } from "@/constants/common/phone.constants";
import { useZodForm } from "@/plugins/react-hook-form";
import type { BusinessUser, BusinessUserChanges } from "@/types/business.types";
import {
  formatUzPhoneDigits,
  parseUzPhoneInput,
  toUzPhoneNumber,
} from "@/utils/phone";
import { businessUserSchema } from "@/validate/business/businessUser.zod";

type BusinessUserAccountFormProps = {
  user: BusinessUser;
  pending: boolean;
  onSave: (changes: BusinessUserChanges, onSaved: () => void) => void;
  onClose: () => void;
};

export function BusinessUserAccountForm({
  user,
  pending,
  onSave,
  onClose,
}: BusinessUserAccountFormProps) {
  const t = useTranslations("business");
  const tAuth = useTranslations("auth");
  const tCommon = useTranslations("common");
  const tValidation = useTranslations("validation");
  const form = useZodForm(businessUserSchema, {
    defaultValues: {
      phone_number: user.phone_number.slice(-9),
      password: "",
      is_active: user.is_active,
    },
  });
  const values = form.watch();
  const errors = form.formState.errors;
  const revalidate = { shouldValidate: form.formState.isSubmitted };
  const phoneChanged =
    toUzPhoneNumber(values.phone_number) !== user.phone_number;
  const activeChanged = values.is_active !== user.is_active;
  const changed = phoneChanged || activeChanged || values.password !== "";

  const submit = form.handleSubmit((data) =>
    onSave(
      {
        ...(phoneChanged
          ? { phone_number: toUzPhoneNumber(data.phone_number) }
          : {}),
        ...(data.password ? { password: data.password } : {}),
        ...(activeChanged ? { is_active: data.is_active } : {}),
      },
      () => form.setValue("password", ""),
    ),
  );

  return (
    <form
      noValidate
      className="flex min-h-0 flex-1 flex-col gap-3"
      onSubmit={submit}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-1">
        <BaseInputPhone
          id="business-user-phone"
          label={tAuth("phone")}
          prefix={UZ_PHONE_PREFIX}
          required
          value={values.phone_number}
          format={formatUzPhoneDigits}
          parse={parseUzPhoneInput}
          error={errors.phone_number ? tValidation("phone") : undefined}
          onChange={(value) => form.setValue("phone_number", value, revalidate)}
        />
        <BaseInputPassword
          id="business-user-password"
          label={t("newPassword")}
          placeholder={t("passwordKeep")}
          showLabel={tAuth("show")}
          hideLabel={tAuth("hide")}
          autoComplete="new-password"
          value={values.password}
          error={errors.password ? tValidation("password") : undefined}
          onChange={(value) => form.setValue("password", value, revalidate)}
        />
        <label className="flex min-h-10 cursor-pointer items-center gap-2">
          <Checkbox
            checked={values.is_active}
            onCheckedChange={(checked) => form.setValue("is_active", checked)}
          />
          {t("userActive")}
        </label>
        <p className="text-xs text-muted-foreground">{t("sessionHint")}</p>
      </div>
      <DialogFooter className="shrink-0">
        <Button type="button" variant="outline" size="lg" onClick={onClose}>
          {tCommon("cancel")}
        </Button>
        <Button type="submit" size="lg" disabled={!changed || pending}>
          {tCommon("save")}
        </Button>
      </DialogFooter>
    </form>
  );
}
