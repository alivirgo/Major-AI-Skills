---
title: "Azure CLI scoped commands"
description: "Preview Bicep changes, build an isolated AKS kubeconfig, and handle Azure CLI errors without relying on cached defaults."
category: "Cloud CLI & Identity"
tags: ["azure-cli", "az", "arm", "aks", "bicep"]
---

# Azure CLI scoped commands

## Preview a resource-group deployment

This Bash script expects an authenticated session, a subscription and tenant ID, a resource group, a local Bicep file, and its JSON ARM parameters file. It queries the requested subscription directly, so it works even when a different subscription is the CLI default. It makes no deployment changes.

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${AZURE_SUBSCRIPTION_ID:?Set the target subscription ID}"
: "${AZURE_TENANT_ID:?Set the target tenant ID}"
: "${AZURE_RESOURCE_GROUP:?Set the target resource group}"

template=${1:?Usage: preview.sh main.bicep parameters.json}
parameters=${2:?Usage: preview.sh main.bicep parameters.json}
[[ -f "$template" && -f "$parameters" ]] || {
  printf 'Template or parameters file is missing.\n' >&2
  exit 2
}

account_tenant=$(az account show --subscription "$AZURE_SUBSCRIPTION_ID" \
  --query tenantId --output tsv)
if [[ "$account_tenant" != "$AZURE_TENANT_ID" ]]; then
  printf 'The target subscription is unavailable in the expected tenant.\n' >&2
  exit 1
fi

az deployment group what-if \
  --subscription "$AZURE_SUBSCRIPTION_ID" \
  --resource-group "$AZURE_RESOURCE_GROUP" \
  --template-file "$template" --parameters "@$parameters" \
  --validation-level Provider
```

Provider validation checks deployment permissions. Use `ProviderNoRbac` when intentionally previewing under a read-only identity and account for that difference in the review. A successful what-if can still return incomplete results. Avoid publishing unreviewed previews when resource properties or parameter values are sensitive. [ARM what-if](https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/template-deploy-what-if)

## Inspect an Entra-integrated AKS cluster

Set `AKS_NAME` and the subscription and resource-group variables above. Run these commands within a Bash script using `set -euo pipefail`. The temporary file keeps the usual kubeconfig and current context intact. Check that the authenticated session and `kubelogin` match the cluster's authentication setup.

```bash
work_dir=$(mktemp -d)
trap 'rm -f -- "$work_dir/config"; rmdir -- "$work_dir"' EXIT
config="$work_dir/config"
az aks get-credentials --subscription "$AZURE_SUBSCRIPTION_ID" \
  --resource-group "$AZURE_RESOURCE_GROUP" --name "$AKS_NAME" \
  --file "$config" --format exec
kubectl --kubeconfig "$config" auth can-i get pods --namespace default
```

Set the namespace and verb to match the request. An authorization denial from Kubernetes and a timeout to a private API server need different fixes. [AKS CLI reference](https://learn.microsoft.com/en-us/cli/azure/aks#az-aks-get-credentials)
