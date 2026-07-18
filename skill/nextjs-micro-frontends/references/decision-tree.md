# Decision interview — ask in this order

Ask these to route the user to the right approach. Stop early when a branch resolves.

1. **How many teams will share this frontend?**
   - Fewer than ~3, or a single small app → **Recommend a modular monolith (one repo, feature
     folders). Do NOT do micro-frontends.** Stop here.
   - 5+ teams blocked on one frontend → continue.
   - No independent CI/CD per team yet → flag that automation is a prerequisite; consider "not yet".

2. **One framework, or several (or a framework migration)?**
   - Several frameworks on one page / gradual migration → **single-spa** (optionally qiankun for
     sandboxing). This is out of scope for this skill; point them there.
   - All one framework (Next.js) → continue.

3. **What are the boundaries?**
   - Whole pages/sections owned by different teams (e.g. `/store`, `/dashboard`, `/docs`) →
     **Multi-Zones.**
   - You need to embed one app's UI _inside another app's page_ → **remote component**
     (fragment for static, iframe for interactive).
   - Both → do both (as the showcase does).

4. **Do squads own a dedicated backend per micro-frontend (a BFF)?**
   - Yes → **vertical Self-Contained Systems**: one repo per squad (frontend + its BFF), polyrepo
     across squads, composed at the UI layer. See `polyrepo-vertical-scs.md`.

5. **Repo strategy?**
   - One org, mostly one stack, shared design system, a platform team → **monorepo** (Turborepo;
     Nx if you need enforced module boundaries + distributed CI).
   - Hard team autonomy / different cadences / strict access isolation → **polyrepo**.

6. **Deploy target?**
   - Vercel → Multi-Zones works natively; the managed **Vercel Microfrontends** product is an
     optional paid layer.
   - Self-host / other → Multi-Zones is host-agnostic (plain `rewrites`/proxy).

7. **Is SSR/SEO critical for the split content?**
   - Yes → prefer Multi-Zones or server-side composition; avoid stacking client runtimes.
   - Heavy cross-section shared state (a checkout wizard) → keep that flow in ONE micro-frontend.

8. **Greenfield or brownfield?**
   - Brownfield → integrate without breaking existing routes; add the zone/rewrite config and one
     new app or route, verify, then expand.
