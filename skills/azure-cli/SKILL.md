---
name: azure-cli
description: "Operate Azure resources with az, verify tenant and subscription, troubleshoot RBAC and workload identity, preview Bicep deployments, and work with AKS, App Service, ACR, Storage, and Key Vault."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["azure", "az", "azure-cli", "arm", "rbac", "managed-identity", "aks", "key-vault", "oidc"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Azure CLI

Examples target **Azure CLI 2.94.1**. Check `az version` for both the CLI and extension versions. Reproduce problems on the pipeline's pinned build before upgrading it. On Windows, 2.94.1 ships x64 MSI and ZIP packages. The 2.94 release line also fixes how AKS credential commands find `kubelogin`. [Microsoft release notes](https://learn.microsoft.com/cli/azure/release-notes-azure-cli?tabs=azure-cli)

## Find the target before changing it

```sh
az cloud show --query name -o tsv
az account show --query '{subscription:id,tenant:tenantId,identityType:user.type}' -o json
az account list --all --query '[].{name:name,id:id,tenant:tenantId,state:state}' -o table
```

Resolve the cloud, tenant, subscription ID, and resource ID from the task or deployment configuration. Use explicit `--subscription` and group/name arguments, or a full resource ID where the command accepts it. Confirm the returned resource ID before modifying a resource found by name. For scripts, use JSON or a single scalar TSV field. Check the CLI exit status before interpreting an empty result.

Use interactive `az login --tenant` for a person, managed identity on supported Azure compute, or workload identity federation for CI. In GitHub Actions, configure the federated subject for the actual branch, tag, or environment and grant the login job `id-token: write`. Match the cloud and token audience for sovereign deployments. Keep access tokens, Key Vault values, SAS URLs, and kubeconfig contents out of logs and chat.

## Match the permission to the operation

| Operation | What to verify |
| --- | --- |
| Create an Azure role assignment | The caller needs `Microsoft.Authorization/roleAssignments/write` at the target scope. Use the assignee's tenant-local object ID or managed identity `principalId`. For a service principal or managed identity, pass `--assignee-object-id` and `--assignee-principal-type ServicePrincipal` to avoid the CLI's directory lookup. |
| App Service pulls an ACR image | Verify the identity assigned to the actual app or slot, then confirm the site's managed identity pull configuration. A user-assigned identity uses its resource ID for attachment, its principal ID for RBAC, and its client ID for `acrUserManagedIdentityID`. Check `acrUseManagedIdentityCreds`, the ACR permission mode, and registry network access. |
| Authorize an ACR pull | Use `AcrPull` in registry RBAC mode or `Container Registry Repository Reader` in RBAC + ABAC mode. For a repository-limited grant, use the registry scope and an appropriate ABAC condition. |
| Inspect Storage or Key Vault | A readable ARM resource can still reject data operations. For Blob commands use `--auth-mode login` when testing the caller's data permissions. For Key Vault, identify the vault's RBAC or access-policy model and check the network path and DNS. |
| Get AKS credentials | Verify the cluster ID and use a separate kubeconfig when debugging. Fetching credentials checks ARM permissions. The subsequent Kubernetes request also needs cluster authentication, authorization, and API-server connectivity. |

[Role assignment reference](https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-cli) · [App Service managed identity pulls](https://learn.microsoft.com/en-us/azure/app-service/configure-custom-container#use-managed-identity-to-pull-image-from-azure-container-registry) · [ACR permission modes](https://learn.microsoft.com/en-us/azure/container-registry/container-registry-rbac-abac-repository-permissions)

For Bicep changes, run what-if with the same scope, template, and parameters as the intended deployment. Review deletes, replacements, and resources what-if could not evaluate before applying. For an imperative change, read the target again and verify the field or provisioning state the request was meant to change.

See [scoped commands](gpt.md) for a what-if script and AKS credential handoff. Use [error triage](gemini.md) when the available evidence is a CLI failure or portal screenshot.
