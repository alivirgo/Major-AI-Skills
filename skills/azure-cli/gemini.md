---
title: "Azure CLI error triage"
description: "Use Azure CLI errors and portal evidence to identify the failed identity, scope, or service endpoint."
category: "Cloud CLI & Identity"
tags: ["azure-cli", "diagnostics", "rbac", "subscription", "managed-identity"]
---

# Azure CLI error triage

Start with the failing command group, error code, time, and request or correlation ID. From a portal capture, compare the tenant, subscription, resource ID, and slot or cluster name against the CLI session. Confirm who ran the failing command. The portal user, CI principal, and app or kubelet identity may each have different permissions.

| Signal | Next check |
| --- | --- |
| `SubscriptionNotFound` or subscription absent from the list | Check the active cloud, tenant used for login, subscription state, and whether the caller has any access at the needed scope. Refresh the account list if access changed. Avoid clearing the shared CLI profile as a first step. |
| `ResourceNotFound` | Compare the full ARM ID and the operation's subscription. Check for a deployment slot or child resource missing from the CLI path. |
| `PrincipalNotFound` on a new assignment | Confirm the tenant-local object ID, then check the principal type. A recently created principal can take time to replicate. |
| `AuthorizationFailed` on role assignment | Read the denied action and exact scope. The assignee's directory lookup and the caller's permission to create an assignment are separate checks. |
| ARM read succeeds but Blob or Key Vault returns 403 | Identify the data-plane identity, role or access policy, and network rules. Check the service's detailed error code before attributing the failure to RBAC. |
| AKS credential download succeeds but `kubectl` fails | Check the selected kubeconfig and exec plugin. Then distinguish API reachability, an authentication failure, and a Kubernetes authorization denial. |

After a recent permission grant, confirm the principal, role, and scope and retest the same operation with bounded retries. Acquire a fresh token when the login or token is stale. Managed identity infrastructure caches tokens, so restarting a shell may have no effect. For escalation, preserve the request ID, timestamp, and error code and redact headers, tokens, secrets, and configuration contents. [Azure RBAC troubleshooting](https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshooting)
