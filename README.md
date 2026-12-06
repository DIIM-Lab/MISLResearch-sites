# MISL Research Sites

A static research umbrella containing robotics and digital twin hubs plus independent project pages.

- `index.html`: research landing page
- `robotics/`, `digital-twin/`, and `additive-manufacturing/`: research hubs
- `projects/<project>/`: self-contained project page with its own CSS, JS and images
- `assets/`: assets shared by the hub pages

Preview locally with `py -m http.server 8000 --bind 127.0.0.1` from this folder.
Each project can be moved independently; update inbound links and configure redirects when its public URL changes.
No deployment or redirects are configured by these files. `CNAME` names the intended domain only.
The original repositories remain separate; updates do not sync automatically.

To add a project, copy `templates/project/` to `projects/<project-name>/`, replace its placeholders, and remove its noindex tag. Add links from each relevant hub. In both Project navigation blocks, replace the default MIS Lab home link with the relevant Digital Twin and/or Robotics hub links; retain it for a standalone project.

## URL migration plan

The existing sites remain live until hosting and redirects are configured. Map old addresses to their new equivalents:

- `https://humandt.mislab.ca/` → `https://research.mislab.ca/digital-twin/`
- `https://humandt.mislab.ca/modeling/` → `https://research.mislab.ca/projects/human-twin-modeling/`
- `https://humandt.mislab.ca/lightpose/` → `https://research.mislab.ca/projects/lightpose/`
- `https://humandt.mislab.ca/precnet/` → `https://research.mislab.ca/projects/precnet/`
- `https://humandt.mislab.ca/gatedmlp/` → `https://research.mislab.ca/projects/gatedmlp/`
- `https://humandt.mislab.ca/trust/` → `https://research.mislab.ca/projects/trust-aware-collaboration/`
- `https://robotics.mislab.ca/` → `https://research.mislab.ca/robotics/`
- `https://robotics.mislab.ca/robotic-disassembly/` → `https://research.mislab.ca/robotics/`
- `https://robotics.mislab.ca/robotic-disassembly/screw-detection-localization/` → `https://research.mislab.ca/projects/screw-detection-localization/`
- `https://robotics.mislab.ca/robotic-disassembly/ai-assembly-instruction/` → `https://research.mislab.ca/projects/ai-assembly-instruction/`

Account for both trailing-slash and `index.html` variants when configuring redirects. These mappings are a plan, not active redirects. Configure and test redirects at the old domains before changing them or disabling their current hosting.
