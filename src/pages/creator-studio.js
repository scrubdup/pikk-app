import { shellPage, esc } from '../ui.js';
import { renderVaultMediaPanelHtml, bindVaultMediaPanel } from './vault-media-ui.js';

// Link only to existing tools; do not imply that a preview is a real connection.
export const CREATOR_STUDIO_TOOLS = Object.freeze([
  { title: 'Camera Studio', href: '#/camera-studio', description: 'Capture photos and short silent videos with original effects, then save locally.', action: 'Open camera' },
  { title: 'Music drafts', href: '#/music?view=upload', description: 'Upload audio you have permission to use as a private track draft. Account verification required.', action: 'Manage music drafts' },
  { title: 'Text posts', href: '#/posts?type=text', description: 'Create persistent text posts when signed in. Photo and video publishing to the feed is not connected yet.', action: 'Create post' },
  { title: 'Live & PIKK Broadcast', href: '#/connect#connect-multistream', description: 'Preview the multi-platform setup. RTMP relay and platform account connections are not active.', action: 'Open broadcast preview' },
]);
export function renderCreatorStudio() {
  return shellPage('PIKK Creator Studio',`
    <div class="pikk-creator-studio">
      <div class="card pikk-studio-intro">
        <h2>Create and manage your media</h2>
        <p>Record on your device, organize private uploads and manage music drafts. Nothing is published or streamed from this workspace automatically.</p>
        <a class="btn ghost" href="#/profile">Account & verification</a>
      </div>
      <section class="pikk-studio-grid" aria-label="Creator tools">
        ${CREATOR_STUDIO_TOOLS.map(tool => `<article class="card pikk-studio-tool"><h3>${esc(tool.title)}</h3><p class="muted">${esc(tool.description)}</p><a class="btn primary" href="${esc(tool.href)}">${esc(tool.action)}</a></article>`).join('')}
      </section>
      <section aria-label="Private media uploads">${renderVaultMediaPanelHtml()}</section>
    </div>`);
}
export function bindCreatorStudio(root) {
  // Use the same verified-session, storage-readiness, cancellation and signed-link guards as Music → Vault.
  bindVaultMediaPanel(root);
}
