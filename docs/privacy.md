# Privacy And Data Flow

Markra is local-first. You can open, edit, and save Markdown without an account, cloud workspace, or Markra-hosted sync service.

This document explains what stays local and what can leave the device by default or through optional features.

## By Default

- Markdown files are ordinary files on disk or browser-selected file handles.
- Desktop settings are stored locally by the Tauri app.
- Web settings are stored in the browser through IndexedDB.
- The web editor caches its built application resources for offline use. Its Service Worker does not cache document contents, provider requests, WebDAV responses, or remote images.
- Desktop release builds share usage statistics by default. Turn them off under **Settings → General → Privacy → Share usage statistics**. Markra remembers this choice across restarts.
- AI providers, web search, remote image upload, backup, and sync only run when configured or triggered.
- Markra does not provide an account system or hosted document storage.

## Local Data

Markra may store these items locally:

- editor preferences, theme choices, keyboard shortcuts, and export settings
- recent files and folders
- workspace state, open tabs, draft state, and file tree sort settings
- AI provider configuration and selected models
- AI agent session summaries and session history
- backup and sync settings

Clearing browser site data removes the web app's offline resources, saved file handles, settings, and unsaved drafts. It does not delete documents already saved to disk; select their original files or folders again to resume access.

Provider API keys and tokens are saved in local Markra settings. Treat the local user profile and device storage as sensitive. Markra does not claim that these settings are separately encrypted by the app.

Desktop launches with `--user-data-dir` store settings and other persistent app data in the selected directory, including any configured credentials. This supports keeping a profile on removable storage. It does not move Markdown documents or rewrite paths to external files. See [Custom User Data Directory](../README.md#custom-user-data-directory) for launch examples and platform details.

## Desktop Analytics

Usage statistics exclude file names, paths, document contents, images, search terms, AI prompts and replies, model names, credentials and error messages. With sharing enabled, desktop release builds send these events to `https://analytics.trackdock.dev/track` starting with the first launch:

| Activity | Events | Additional data |
| --- | --- | --- |
| Main window startup, settings and runtime errors | `app_launch`, `settings_opened`, `app_error` | None |
| Documents and folders | `file_created`, `file_opened`, `folder_opened`, `file_saved`, `image_saved` | None. `file_saved` covers manual saves. |
| Successful document export | `file_exported` | Format. Also increments the `exports` counter. |
| Search and navigation | `search_opened`, `quick_open_used` | Search scope (document, replace or workspace) for `search_opened` |
| Editor and appearance | `editor_mode_changed`, `view_mode_changed`, `theme_changed` | Selected mode for mode changes |
| Editor switches | `read_only_changed`, `typewriter_mode_changed`, `vim_mode_changed` | Enabled or disabled |
| AI actions | `ai_chat_sent`, `ai_edit_used`, `ai_edit_applied` | None |
| Operation results | `ai_request_completed`, `backup_completed`, `sync_completed` | Success or failure |
| Manual update checks | `update_checked` | Whether an update is available |

The SDK includes a random installation ID, timestamps, the app version and Tauri runtime. The ID lets Trackdock link events from the same installation. The service can see the connection's IP address. Markra omits cookies and the referring URL.

The WebView stores the preference, installation ID and pending events locally. Each window retries its own queue when active. Turning sharing off stops new reports and removes the local ID and queues for all windows in this profile. It cannot retract requests already sent. The web editor, Quick Look previews and development server do not run this integration.

## AI Requests

AI requests are sent only to the provider endpoint you configure or select. The request can include:

- the selected text or document context needed for the action
- chat messages and previous assistant responses in the active AI session
- applicable workspace `AGENTS.md` instructions, available Agent Skill metadata, and activated or loaded Skill content
- enabled AI tool results, such as document search or workspace reads
- model, reasoning, web-search, and provider-specific request options

Different providers have different retention and training policies. Review the provider policy before sending sensitive content.

## Web Search

Web search is optional in the desktop editor. When the composer search toggle is on, a model with built-in search uses its own AI provider. Other supported models use the search provider selected in Web Search settings.

- Local Bing sends queries to Bing.
- SearXNG sends queries to the configured instance, which may forward them to its search engines.
- Parallel sends queries to Parallel at `https://mcp.parallel.ai/mcp` and uses the passages it returns.

For Bing and SearXNG, Markra may fetch pages directly from result websites. The AI provider can receive the resulting passages and URLs as tool output.

## Spellcheck Dictionaries

Desktop spellcheck uses local dictionary files. Language packs are not bundled with the app; when you download or refresh one, Markra requests the spellcheck manifest and dictionary files from the Markra dictionaries GitHub Releases. Downloaded dictionaries are cached in the Tauri app data directory and verified with SHA-256 before use.

Dictionary downloads do not include document content. Personal spellcheck words are stored locally with Markra settings.

## Remote Image Storage

Pasted or dropped images can stay local, or they can be uploaded when you choose a remote storage provider.

Supported storage paths include:

- local Markdown-adjacent image folders
- WebDAV
- PicGo/PicList through a local server
- S3-compatible object storage in the desktop runtime

Remote upload settings, credentials, and public base URLs are stored locally in Markra settings.

## Backup

Desktop backups are local one-way safety copies. Backup copies notes from the current source folder to a local target folder. It does not download, merge, or write changes back to the source folder.

Backup can be run manually, on exit, or on a schedule when configured.

## Settings Backup

Settings backup is optional and only runs when you manually choose backup or restore. Backups can use a local JSON file, WebDAV, or S3-compatible object storage. PicGo/PicList is not available for settings backup because its upload API does not provide stable file read and write operations. Device-local paths, local backup and note sync state, proxy settings, system fonts, and local template references stay on the current device.

AI keys, custom provider headers, and remote storage credentials are excluded by default. If you explicitly include sensitive settings, those values are stored unencrypted in the selected backup target. Review the local file location or storage provider's access controls and retention policy before enabling that option.

## WebDAV Sync

Desktop WebDAV sync is optional and disabled by default. When enabled, it keeps the current notes folder and a configured remote WebDAV folder aligned.

Sync can upload, download, delete, and preserve conflict copies. Sync metadata is stored in the notes folder under `.markra-sync`.

## Desktop And Web Differences

The desktop app can access native file paths, watch files, open folders, run local backups, and sync through WebDAV. The web editor runs inside browser permission and CORS limits, so it uses browser file handles, downloads, print-to-PDF, IndexedDB settings, and direct browser network requests where supported.

## Network Settings

Desktop network settings can apply to AI requests, web search, web image downloads, spellcheck dictionary downloads, remote sync, remote image uploads, and update checks. Localhost, LAN, and private IP bypass settings exist for tools such as Ollama, PicGo, and NAS WebDAV.
