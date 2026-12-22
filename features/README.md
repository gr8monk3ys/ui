# Top features

What a visitor or an app consuming the registry must be able to do, each with the check the `verify` skill's Drive
step runs. The `curl` rows need `bun run build`, then `bun run start --port 3112`.

| Feature | Check | Expect |
|---|---|---|
| Land on the gallery | `curl -sS localhost:3112 \| grep -o '<title>[^<]*</title>'` | `<title>lscaturchio UI: the identity registry for shadcn/ui</title>` |
| Fetch a registry item | `curl -sS -o /dev/null -w '%{http_code} %{content_type}' localhost:3112/r/button.json` | `200 application/json; charset=UTF-8` |
| Install theme and components into an app | `bun run smoke` | `all expected files landed`, then `consumer build OK` |
| Browse the component pages | `curl -sS localhost:3112/components/forms \| grep -o '<h1[^>]*>[^<]*'` | an h1 ending `Forms &amp; inputs` |
| Read the registry as an agent | `curl -sS localhost:3112/llms.txt \| head -1` | `# lscaturchio UI` |
