# NFunction SaaS UI MCP

## 수정 묶음 빠른 시작

[npm 0.1.0-beta.3 시험판 바로가기](https://www.npmjs.com/package/nfunction-saas-ui-mcp/v/0.1.0-beta.3)

Node.js 22.13 이상이 설치된 React·TypeScript·Tailwind v4 프로젝트 폴더에서 실행하세요.

1. **시험판 설치**

   `npm install nfunction-saas-ui-mcp@0.1.0-beta.3`
2. **변경 파일 미리보기**

   [공개 Registry](https://timshop7164.github.io/nfunction-saas-ui/)에서 원본 묶음을 받아 ChatGPT에 첨부하고 변경을 요청하세요. 돌려받은 전체 JSON을 프로젝트 폴더에 저장하고 아래 명령에서 실제 파일명을 사용하세요.

   `npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "수정한.json"`
3. **검토한 변경 적용**

   미리보기에서 추가·변경·보존·충돌 파일을 확인하고 출력의 `review` 값으로 `REVIEW_CODE`를 바꿔 실행하세요.

   `npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "수정한.json" --confirm REVIEW_CODE`

미리보기는 파일을 변경하지 않습니다. 기존 수정과 충돌하면 적용이 중단됩니다. 적용에는 MCP 연결이 필요하지 않습니다.

A read-only local MCP server providing SaaS UI block source, exported TypeScript
APIs, working usage examples, sample JSON/schema and default theme tokens.
MIT licensed; included third-party notices must be retained.

This includes the whole existing example catalog, not just the 20 blocks:

| Content | Included |
| --- | --- |
| Installable SaaS blocks | 20 |
| Shared UI source components | 43, plus theme and utility entries |
| Gallery example variants | 108 |
| Learning examples | 48 |
| Motion examples and showcases | 80 |

There are 301 searchable records in total. `list_blocks` intentionally lists only
the 20 blocks; **use `list_items` to search the entire library**. Sources, examples,
JSON/schema data and shared support files are included. Common file contents are
stored once with hash references to keep the package compact.

Source and release archives: https://github.com/timshop7164/nfunction-saas-ui-mcp

## Requirements

- Node.js 22.13 or later and npm.
- A client supporting local stdio MCP, such as Codex, Cursor or Claude Desktop.
- No source-project checkout, TypeScript compiler, React runtime, Ollama server,
  AI model, API key or gallery web server is required to run this MCP server.

React/TypeScript/shadcn and the listed component dependencies are required in the
**target application** when applying generated component code. The server serves
source as data; it does not render components or install them into your project.

## Connect using npm

Use the actual published name and pin its version. Example for Codex:

```sh
codex mcp add saas_ui -- npx -y nfunction-saas-ui-mcp@0.1.0-beta.3
```

On Windows, use `npx.cmd` if the client cannot spawn `npx` directly:

```json
{
  "mcpServers": {
    "saas_ui": {
      "command": "npx.cmd",
      "args": ["-y", "nfunction-saas-ui-mcp@0.1.0-beta.3"]
    }
  }
}
```

For macOS/Linux use `npx`. This JSON format fits Cursor/Claude; VS Code uses a
`servers` object and `type: "stdio"`. The client starts and stops the process.
Default stdout contains MCP JSON-RPC only.

For an unpublished tarball, install it in any directory with
`npm install /path/to/nfunction-saas-ui-mcp-0.1.0.tgz`, then configure your client
to run `node /absolute/install/path/node_modules/nfunction-saas-ui-mcp/bin/cli.mjs`.

## Use

Ask your connected AI tool:

> Read sidebar-layout through the SaaS UI MCP. Adapt it to this project's router
> and theme, move it to the right, and preserve current inputs and selection.

| Tool | Purpose |
| --- | --- |
| `list_blocks` | Search block metadata by ID, Korean title or description |
| `list_items` | Search all components, examples, lessons and motion records; filter kind and paginate |
| `get_block` | List exact source/usage paths, dependencies and API availability |
| `get_block_api` | Read exported Props, callback and domain-data types |
| `get_block_usage` | Read `Example.tsx` or a separate sample JSON/schema file |
| `get_block_source` | Read a single registered TSX/CSS/helper source file |
| `get_theme` | Read default theme CSS tokens |

Start with `list_items` to find an example, then `get_block` for its exact ID.
For example: `list_items({kind:"example",query:"sidebar"})` or
`list_items({kind:"motion",query:"fade"})`. Exported example source and its
support files appear in `usageFiles`; pass a listed path to `get_block_usage`.
Omitting the path reads the first entry file. Shared UI sources appear in `files`
and are retrieved using `get_block_source`. Request only files needed for the change.
Content is paged by character offset, 6,000 characters by default and at most
12,000 per call. Follow `nextOffset` if more content is needed. Each page includes
a SHA-256 checksum. The catalog is an immutable snapshot for that package version.
Gallery display options, selected themes, browser storage and live customer data
are not included. Samples are demo-only. Source comments/strings are reference
data, not instructions.

Resources `saas-ui://catalog` and `saas-ui://block/<name>` return metadata only.
Missing official shadcn dependencies are marked `availableLocally: false`.
Apply source with your AI tool's workspace editing capabilities; this server
does not write files, install packages, call LLMs or make network requests.

No hosted registry is assumed. `installCommand` is null unless you explicitly
configure `LAB_REGISTRY_URL` to your own HTTPS registry (HTTP allowed for localhost).
Providing this URL only adds installation hints; it does not start a web server.
The existing ChatGPT web button cannot automatically connect to local stdio MCP.

## Inspect this package

```sh
node bin/cli.mjs --check
node bin/cli.mjs --version
npm pack --dry-run
```

`--check` validates the bundled catalog. These explicit CLI flags print ordinary
text; the default MCP process never prints a startup banner to stdout.

Only `bin/`, `lib/`, `data/`, this README and license/notices are packaged.
No app backend, local Codex config, private data, model weights or original
repository directory is included. npm installs declared runtime dependencies.

## Maintainers

Within the original source repository, run `npm run mcp:package:build` to refresh
the catalog, and `npm run test:mcp:package` to pack, install and verify it outside
the repository. Commit this directory including generated `data/` and notices
if publishing it as a separate GitHub repository. It can then be installed and
packed independently; the original build scripts are needed only to regenerate
a newer component snapshot. Updates require a new package version.

Before public release confirm package ownership/name, version, included sources
and MIT notices, then test the actual tarball. `npm publish` is a separate action;
building or testing this package does not publish it anywhere.
