"use client";

import { useTranslations } from "next-intl";

import { BaseCrudScreen } from "@/component/base/crud/BaseCrudScreen";
import { AGENT_COLUMNS } from "@/constants/columns/columns.constants";
import { agentQuery } from "@/rest/query/reference/reference.query";
import { agentSchema } from "@/validate/reference/reference.zod";

export function AgentsList() {
  const t = useTranslations("common");
  const tReference = useTranslations("reference");
  const list = agentQuery.useList();
  const create = agentQuery.useCreate();
  const update = agentQuery.useUpdate();
  const remove = agentQuery.useRemove();

  return (
    <BaseCrudScreen
      storageKey="agents.columns"
      defaults={AGENT_COLUMNS}
      rows={list.data ?? []}
      loading={list.isPending}
      pending={create.isPending || update.isPending || remove.isPending}
      createSchema={agentSchema}
      getName={(row) => row.agent_name}
      toValues={(row) => ({
        agent_name: row?.agent_name ?? "",
        agent_code: row?.agent_code ?? "",
      })}
      onCreate={create.mutateAsync}
      onUpdate={(id, payload) => update.mutateAsync({ id, payload })}
      onRemove={remove.mutateAsync}
      fields={[
        { name: "agent_name", label: t("name"), required: true },
        { name: "agent_code", label: tReference("code"), required: true },
      ]}
      columns={[
        {
          key: "name",
          header: t("name"),
          toggleable: false,
          cell: (row) => row.agent_name,
        },
        {
          key: "code",
          header: tReference("code"),
          cell: (row) => row.agent_code,
        },
      ]}
    />
  );
}
