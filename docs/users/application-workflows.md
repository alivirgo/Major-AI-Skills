# Application skills updated in 2.6.0

Major AI Skills gives coding agents instructions for tasks such as verifying a STEP export, checking a render, previewing a deployment, and testing model readiness. The versions below reflect the tools covered by this update.

To install one skill from GitHub, pass its exact ID. This command installs the current FFmpeg instructions:

```sh
npx skills add alivirgo/Major-AI-Skills --skill ffmpeg
```

The application and its licenses, plug-ins, or runtimes are separate prerequisites. The [full catalog](../../CATALOG.md) lists the rest of the skills and their install commands.

## CAD, assemblies, and research imaging

| Skill | Version covered | Example task |
| --- | --- | --- |
| [SOLIDWORKS](../../skills/solidworks/SKILL.md) | SOLIDWORKS Design 2027 | Check a configuration-specific STEP export and report save diagnostics. |
| [Siemens NX](../../skills/siemens-nx/SKILL.md) | Siemens Designcenter 2612 | Inventory a native part and report solids, sheets, and load problems. |
| [CATIA](../../skills/catia/SKILL.md) | V5-6R2027 and 3DEXPERIENCE R2027x | Read an assembly tree while preserving repeated component placements. |
| [3D Slicer](../../skills/3d-slicer/SKILL.md) | 5.12.4 | Verify voxel order and spatial alignment with a synthetic research volume. |

## Video, 3D, and audio

| Skill | Version covered | Example task |
| --- | --- | --- |
| [Blender](../../skills/blender/SKILL.md) | 5.3.1 | Render a Cycles still in batch and verify a selected-object GLB export. |
| [Adobe Premiere Pro](../../skills/adobe-premiere-pro/SKILL.md) | 27.0.1 | Add frame-based chapter markers with UXP and avoid duplicate markers on repeat runs. |
| [Cinema 4D](../../skills/cinema-4d/SKILL.md) | 2027.1.1 with Redshift 2027.1.0 | Find unresolved scene assets before submitting a render from the intended Take. |
| [Remotion](../../skills/remotion/SKILL.md) | 4.0.549 | Render a title card from validated props and check PNG and H.264 output. |
| [FFmpeg](../../skills/ffmpeg/SKILL.md) | 9.1 | Select the intended media streams, encode an SDR MP4, and decode it to check for errors. |
| [Ableton Live](../../skills/ableton-live/SKILL.md) | 12.4.17 | Read session tempo through Max for Live and trace clip launch or routing problems. |
| [Adobe After Effects](../../skills/adobe-after-effects/SKILL.md) | 27.0.1 | Place a title at explicit frame boundaries and check the render range. |

## Cloud operations and API testing

| Skill | Version covered | Example task |
| --- | --- | --- |
| [Azure CLI](../../skills/azure-cli/SKILL.md) | 2.94.1 | Preview a Bicep deployment for the intended tenant and subscription, or inspect AKS with a temporary kubeconfig. |
| [Ansible](../../skills/ansible/SKILL.md) | 15.1.0 with ansible-core 2.22.1 | Preview a template change, reject invalid output, and confirm the second apply reports zero changes. |
| [Cloudflare DNS](../../skills/cloudflare-dns/SKILL.md) | API v4 and Cloudflare CLI 1.1.0 | Preview a DNS request and compare authoritative and recursive answers after a change. |
| [Postman](../../skills/postman/SKILL.md) | Desktop 12.40.4 and CLI 1.97.2 | Choose a runner for the collection format and make failed response assertions fail CI. |
| [Consul](../../skills/consul/SKILL.md) | 2.1.1 | Check that a service instance appears in discovery only after its health check passes. |

## Search, analytics, and model inference

| Skill | Version covered | Example task |
| --- | --- | --- |
| [Elasticsearch](../../skills/elasticsearch/SKILL.md) | 9.6.0 | Verify a strict mapping through an alias and plan for writes that arrive during reindexing. |
| [ClickHouse](../../skills/clickhouse/SKILL.md) | 26.11.15.10 | Use a known row count and an explain plan to check MergeTree pruning. |
| [Hugging Face Transformers](../../skills/huggingface-transformers/SKILL.md) | 5.27.1 | Verify chat-template tokenization before loading model weights. |
| [vLLM](../../skills/vllm/SKILL.md) | 0.35.0 | Check server health, model routing, and chat responses, and plan KV-cache capacity. |

## What was verified?

- **Executed on the referenced tools.** Blender renders and GLB export, Remotion PNG and MP4 output, the Ansible local playbook, Cloudflare CLI request preview, the Elasticsearch mapping and query, FFmpeg encoding and decoding, the Transformers tokenizer, Postman CLI pass and fail assertions, the ClickHouse pruning query, and Consul health transitions.
- **Fixtures and mocks.** Azure CLI flags were checked on the pinned CLI and the scripts exercised with mocked commands. The vLLM probe ran against a local HTTP fixture. The Premiere Pro, Cinema 4D, Siemens NX, CATIA, 3D Slicer, Ableton Live, and After Effects examples used interface mocks.
- **API documentation review.** The SOLIDWORKS VBA example was reviewed against the documented save API. Running it requires a licensed SOLIDWORKS session.
