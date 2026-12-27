import {roomShelf,creatorActivity,bindRoomShelf} from './test-rooms.js';
import { supportLink } from '../creator-support.js';
import {
  getState,
  getProfile,
  listFollowers,
  listFollowing,
  syncRemoteAuthUser,
  clearAuthenticatedUser,
  updateProfile,
  followUser,
  unfollowUser,
  isAdmin,
  isDemoAdminAllowed,
  setAdminRole,
} from '../store.js';
import { esc, toast, shellPage } from '../ui.js';
import { GENDER_LABELS, genderOptionsHtml } from '../../backend/src/genders.js';
import { navigate } from '../router.js';
import { profileRouteHref } from '../profile-links.js';
import { signInRetrySeconds, authApi, isPikkApiConfigured } from '../api/auth-client.js';
import { noteLiveAuthMe, clearLiveAuthMe, currentAuthGeneration, isAuthGenerationCurrent, invalidateAuthProbes, getLiveAuthMeUserId } from '../auth/readiness.js';
import { getMembershipView, requestMembershipSync } from '../membership-sync.js';
import { membershipChipText, paintMembershipStatus } from '../membership-view.js';
import { accountApi } from '../api/account-client.js';
import { renderSignupSecurityNotice } from './legal.js';
import { signOutBackendSession } from '../auth/sign-out.js';

function refresh(path) {
  navigate(path || '#/profile');
}

function avatarHtml(p) {
  if (p.avatar) {
    return `<img class="avatar" src="${esc(p.avatar)}" alt="" style="object-fit:cover" />`;
  }
  return `<div class="avatar">${esc((p.username || '?')[0].toUpperCase())}</div>`;
}

function peopleList(title, people) {
  if (!people.length) return `<div class="card"><h3>${esc(title)}</h3><p class="muted">None yet.</p></div>`;
  return `<div class="card"><h3>${esc(title)}</h3>
    <ul class="list-plain">${people
      .map(
        (p) =>
          `<li><a href="${esc(profileRouteHref(p.id))}"><span>${esc(p.username)}</span></a>
           <a class="chip" href="${esc(profileRouteHref(p.id))}">View</a></li>`
      )
      .join('')}</ul></div>`;
}

export function renderProfile(route) {
  const viewId = route?.parts?.[1] || null;
  const state = getState();
  const cached = isPikkApiConfigured() && state.user && state.user.authSource !== 'backend' ? null : state.user;
  const user = route?.path === '/sign-in' && isPikkApiConfigured() && getLiveAuthMeUserId() !== cached?.id ? null : cached;
  const { posts } = state;
  const isOwnPreview = !!(viewId && user && viewId === user.id && route?.query?.view === 'public');
  const viewingOther = !!viewId && (!user || viewId !== user.id);

  // Public profile by id, including the signed-in owner's read-only preview.
  if (viewingOther || isOwnPreview) {
    const profile = getProfile(viewId);
    // When the API is configured and this id/handle is not a local demo profile,
    // load the persistent backend public profile (no localStorage invent).
    if (!profile && isPikkApiConfigured() && viewingOther) {
      return shellPage(
        'Profile',
        `<section id="backendPublicProfile" data-handle="${esc(viewId)}"><div class="card muted">Loading @${esc(viewId)}…</div></section>`,
        { lead: 'Persistent PIKK account profile' }
      );
    }
    if (!profile) {
      return shellPage(
        'Profile',
        `<div class="card muted">User not found.</div>
         <a class="btn" href="#/profile">Back</a>`
      );
    }
    const theirPosts = posts.filter((p) => p.userId === profile.id);
    const isFollowing = user && !isOwnPreview && (user.following || []).includes(profile.id);
    const followers = listFollowers(profile.id);
    const following = listFollowing(profile.id);
    const body = `
      <section class="pikk-profile-cover" aria-label="Public PIKK profile">
        <div class="pikk-profile-cover-inner">
          <span class="pikk-profile-cover-kicker">${isPikkApiConfigured() ? 'PIKK · LOCAL DEMO PROFILE' : 'PIKK · CREATOR PROFILE'}</span>
          ${avatarHtml(profile)}
          <div>
            <h2 style="margin:0">${esc(profile.username)}${profile.verified ? ' ✓' : ''}</h2>
            <p class="muted" style="margin:4px 0 0">${esc(profile.bio || '')}</p>
            ${profile.verified ? '<span class="chip">Verified</span>' : ''}
          </div>
        </div>
        <div class="stats pikk-profile-stats">
          <div><strong>${theirPosts.length}</strong><span>Posts</span></div>
          <div><strong>${(profile.followers || []).length}</strong><span>Followers</span></div>
          <div><strong>${(profile.following || []).length}</strong><span>Following</span></div>
        </div>
        <div class="row wrap pikk-profile-shortcuts">
          ${
            isOwnPreview
              ? `<a class="btn primary" href="#/profile">Edit profile</a>`
              : user
                ? `<button class="btn ${isFollowing ? 'ghost' : 'primary'}" id="pubFollow" data-uid="${esc(
                    profile.id
                  )}" data-on="${isFollowing ? '1' : '0'}">${isFollowing ? 'Unfollow' : 'Follow'}</button>`
                : `<a class="btn primary" href="#/profile">Sign in to follow</a>`
          }
          <a class="btn ghost" href="#/posts">Posts feed</a>${isOwnPreview ? "" : supportLink(profile.username||profile.id)}
          ${isOwnPreview ? '' : '<a class="btn ghost" href="#/profile">My profile</a>'}
        </div>
      </section>
      <div class="card">
        <h3>Posts</h3>
        ${
          theirPosts.length
            ? theirPosts
                .map(
                  (p) =>
                    `<div style="padding:8px 0;border-bottom:1px solid var(--line)">
                      <div class="muted" style="font-size:11px">${new Date(p.at).toLocaleString()}</div>
                      ${esc(p.text)}
                      ${p.image ? `<img src="${esc(p.image)}" alt="" style="margin-top:8px;border-radius:12px;max-height:200px;object-fit:cover;width:100%" />` : ''}
                    </div>`
                )
                .join('')
            : '<p class="muted">No posts yet.</p>'
        }
      </div>
      ${peopleList('Followers', followers)}
      ${peopleList('Following', following)}
    `;
    return shellPage(profile.username, body);
  }

  // Own profile / sign-in
  if (!user) {
    return shellPage(
      'Sign in or create account',
      `
      <section class="pikk-profile-guest-hero" aria-label="Join PIKK">
        <p class="kicker">PIKK · YOUR PROFILE</p>
        <h2>Your space. Your people. <span>One PIKK.</span></h2>
        <p>Create your PIKK account or sign in to follow creators, post, message and use account tools.</p>
        <span class="chip">${isPikkApiConfigured() ? "Account API configured · live availability not yet verified" : "Account service configuration pending"}</span>
      </section>
      <div class="card" id="signInCard">
        <h3>Sign in</h3>
        <form id="pikkLoginForm">
        <div class="field"><label for="loginEmail">Email</label><input id="loginEmail" type="email" required autocomplete="email" /></div>
        <div class="field"><label for="loginPassword">Password</label><input id="loginPassword" type="password" required autocomplete="current-password" /></div>
        <button class="btn primary block" id="loginAccountBtn" type="submit">Sign in</button>
        </form>
        <p id="loginStatus" role="status" aria-live="polite"></p>
        <p style="margin:10px 0 0"><a class="muted" href="#/forgot-password">Forgot password?</a></p>
        <p class="muted" style="margin:10px 0 0">PIKK uses a secure server session cookie. Your password is not stored in browser-local profile state.</p>
      </div>
      <div class="card" id="createAccount">
        <p class="kicker">PIKK account</p>
        <h3>Create account</h3>
        <div class="field"><label for="signupDisplay">Display name</label><input id="signupDisplay" autocomplete="name" maxlength="60" /></div>
        <div class="field"><label for="signupHandle">Username</label><input id="signupHandle" autocomplete="username" maxlength="30" placeholder="3–30 letters, numbers or _" /></div>
        <div class="field"><label for="signupEmail">Email</label><input id="signupEmail" type="email" autocomplete="email" /></div>
        <div class="field"><label for="signupPassword">Password</label><input id="signupPassword" type="password" autocomplete="new-password" minlength="10" placeholder="10+ chars · a letter + a number" /></div>
        <div class="field"><label for="signupGender">Gender</label><select id="signupGender" required>${genderOptionsHtml()}</select><small class="muted">Chosen once at signup and cannot be changed later.</small></div>
        <details id="signupBetaInvite">
          <summary>Have a beta invitation?</summary>
          <div class="field"><label for="signupInviteCode">Invitation code</label><input id="signupInviteCode" type="password" autocomplete="off" spellcheck="false" maxlength="43" /><small class="muted">Use the email address your private invitation was issued for.</small></div>
        </details>
        ${renderSignupSecurityNotice()}
        <button class="btn primary block" id="signupAccountBtn">Create PIKK account</button>
      </div>
      <div class="card">
        <h3>Official profile</h3>
        <p class="muted" style="margin:0 0 8px">Music, Vault Coming Soon, Foreign X-Change — start here.</p>
        <a class="btn" href="#/profile/dbs">@DatBoiSkeet</a>
      </div>
      <div class="card">
        <h3>Become a Creator</h3>
        <p class="muted">After you sign in, apply for Clipper, Creator/Streamer, Brand, Affiliate, or Seller. Admin review unlocks tools — no automatic earnings access.</p>
        <div class="pikk-profile-creator-actions">
          <a class="btn" href="#/signup">Creator applications</a>
          <a class="btn" href="#/clippers">Clippers apply</a>
          <a class="btn ghost" href="#/guidelines">Guidelines</a>
          <a class="btn ghost" href="#/support" data-profile-support>Support</a>
        </div>
      </div>`,
      { lead: 'Free PIKK fan profile · follow · posts · role apps · TEST MODE.' }
    );
  }

  const myPosts = posts.filter((p) => p.userId === user.id);
  const followers = listFollowers(user.id);
  const following = listFollowing(user.id);
  const m = user.memberships || {};
  let body = `
    ${user.authSource === 'backend' && getLiveAuthMeUserId() !== user.id ? '<div class="card" id="profileSessionWarning"><strong>Saved profile · session not confirmed</strong><p>Sign in again if the account service cannot confirm your session.</p><a class="btn primary" href="#/sign-in">Sign in</a></div>' : ''}
    ${user?.handle?roomShelf('',user.handle):''}
    <section class="pikk-profile-cover" aria-label="Your PIKK profile">
      <div class="pikk-profile-cover-inner">
        <span class="pikk-profile-cover-kicker">PIKK · MY PROFILE</span>
        ${avatarHtml(user)}
        <div>
          <h2 style="margin:0">${esc(user.username)}</h2>
          <p class="muted" style="margin:4px 0 0">${esc(user.bio)}</p>
          <span class="chip">${user.authSource === 'backend' ? (user.emailVerified ? 'Backend account · email verified' : 'Backend account · verification pending') : 'Legacy demo account'}</span>
          ${isPikkApiConfigured()
            ? (() => { const c = membershipChipText(getMembershipView()); return `<span class="chip" data-server-membership="chip"${c ? '' : ' hidden'}>${esc(c || '')}</span>`; })()
            : (m.skeetPlus || m.backstage || m.innerCircle ? `<span class="chip">${m.innerCircle ? 'Inner Circle' : m.backstage ? 'Backstage' : 'PIKK+'}</span>` : '')}
        </div>
      </div>
      <div class="stats pikk-profile-stats">
        <div><strong>${myPosts.length}</strong><span>Posts</span></div>
        <div><strong>${(user.followers || []).length}</strong><span>Followers</span></div>
        <div><strong>${(user.following || []).length}</strong><span>Following</span></div>
      </div>
      <div class="row wrap pikk-profile-shortcuts">
        <a class="btn" href="#/posts">New post</a>
        <a class="btn" href="${esc(profileRouteHref(user.id, 'public'))}">Public view</a>
        <a class="btn" href="#/profile-shop">Profile Shop</a>
        <a class="btn" href="#/messages">Messages</a>
        ${user.authSource === 'backend' && !user.emailVerified ? '<button class="btn ghost" id="resendVerifyBtn">Resend verification email</button>' : ''}
        <button class="btn ghost" id="signoutBtn">Sign out</button>
      </div>
    </section>

    <div id="profileOwnerTools" hidden></div>
    <div class="card" id="editCard">
      <h3>Edit profile</h3>
      <div class="field"><label>Bio</label>
        <textarea id="editBio" maxlength="280">${esc(user.bio || '')}</textarea></div>
      <div class="field"><label>Avatar URL</label>
        <input id="editAvatar" placeholder="/brand/… or https://…" value="${esc(user.avatar || '')}" /></div>
      <button class="btn primary" id="saveProfile">Save</button>
    </div>

    <div class="card">
      <h3>Your posts</h3>
      ${
        myPosts.length
          ? myPosts
              .map(
                (p) =>
                  `<div style="padding:8px 0;border-bottom:1px solid var(--line)">
                    <div class="muted" style="font-size:11px">${new Date(p.at).toLocaleString()}</div>
                    ${esc(p.text)}
                  </div>`
              )
              .join('')
          : '<p class="muted">No posts yet.</p>'
      }
    </div>

    ${peopleList('Followers', followers)}
    ${peopleList('Following', following)}

    <div class="card">
      <h3>Roles &amp; membership</h3>
      <p class="muted" style="margin:0 0 8px">Clipper campaigns, Live creator tools, brand ads, or PIKK+ / Backstage / Inner Circle for Vault access.</p>
      <a class="btn block" href="#/clippers">Apply as Clipper <span class="badge-cs badge-cs-inline">Coming Soon</span></a>
      <a class="btn block" href="#/signup" style="margin-top:8px">Other creator roles</a>
      <a class="btn block" href="#/music" style="margin-top:8px">Music &amp; Vault membership</a>
    </div>

    ${isDemoAdminAllowed() ? `<div class="card">
      <h3>Demo Admin · DEV ONLY</h3>
      <p class="muted" style="font-size:12px">Sets <code>user.role='admin'</code> in localStorage <code>dbs_v1</code>. Dev builds without a backend only; real admin is staff-only.</p>
      <div class="row wrap" style="margin-top:8px">
        <span class="chip">${isAdmin() ? 'role=admin' : 'role=fan'}</span>
        <button class="btn ${isAdmin() ? 'ghost' : 'primary'}" id="toggleAdmin">${isAdmin() ? 'Revoke admin' : 'Enable Demo Admin'}</button>
        <a class="btn" href="#/admin">Open Admin</a>
      </div>
    </div>` : ''}
  `;
  const genderCard = `<div class="card" id="accountGenderCard">
      <h3>Account gender</h3>
      <p id="accountGenderValue"><span class="chip">Loading…</span></p>
      <p class="muted" style="font-size:12px">Chosen at signup and saved on the PIKK server. It cannot be changed. If it was entered by mistake, contact <a href="#/support">Support</a>.</p>
      <div id="accountGenderLegacy" hidden>
        <p class="muted" style="font-size:12px">Your account was created before gender was asked at signup. You can set it once; it locks immediately.</p>
        <div class="row wrap" style="gap:8px"><select id="accountGender" aria-label="Account gender">${genderOptionsHtml()}</select><button type="button" class="btn" id="saveAccountGender">Set once</button></div>
      </div></div>`;
  body += genderCard;
  return shellPage('Profile', body);
}

export function bindProfile(root) {
  bindRoomShelf(root);
  const backendPublic = root.querySelector('#backendPublicProfile');
  if (backendPublic && isPikkApiConfigured()) {
    const handle = backendPublic.dataset.handle || '';
    accountApi.publicProfile(handle).then((data) => {
      const p = data?.user;
      if (!p?.handle) throw new Error('User not found');
      const avatar = p.avatar_url
        ? `<img class="avatar" src="${esc(p.avatar_url)}" alt="" style="object-fit:cover" />`
        : `<div class="avatar">${esc((p.display_name || p.handle || '?')[0].toUpperCase())}</div>`;
      const canFollow = getState().user?.authSource === 'backend' && getState().user?.handle
        && getState().user.handle.toLowerCase() !== String(p.handle).toLowerCase();
      backendPublic.innerHTML = `
        <section class="pikk-profile-cover" aria-label="Public PIKK profile">
          <div class="pikk-profile-cover-inner">
            <span class="pikk-profile-cover-kicker">PIKK · PUBLIC PROFILE</span>
            ${avatar}
            <div>
              <h2 style="margin:0">${esc(p.display_name || p.handle)}</h2>
              <p class="muted" style="margin:4px 0 0">@${esc(p.handle)}</p>
              <p class="muted" style="margin:6px 0 0">${esc(p.bio || '')}</p>
            </div>
          </div>
          <div class="row wrap pikk-profile-shortcuts">
            ${canFollow ? `<button type="button" class="btn primary" id="backendPubFollow" data-handle="${esc(p.handle)}">Follow</button>` : ''}
            <a class="btn" href="#/posts">Posts feed</a>
            <a class="btn ghost" href="#/messages?view=new&handle=${encodeURIComponent(p.handle)}">Message</a>
            <a class="btn ghost" href="#/profile">My profile</a>
          </div>
        </section>
        ${creatorActivity(p.handle)}`;
      bindRoomShelf(backendPublic);
      root.querySelector('#backendPubFollow')?.addEventListener('click', async (ev) => {
        const btn = ev.currentTarget;
        try {
          const { postsApi } = await import('../api/posts-client.js');
          await postsApi.follow(btn.dataset.handle);
          toast('Following @' + btn.dataset.handle);
          btn.textContent = 'Following';
          btn.disabled = true;
        } catch (err) {
          toast(err?.code === 'email_unverified' ? 'Verify your email before following' : (err?.message || 'Could not follow'));
        }
      });
    }).catch((err) => {
      backendPublic.innerHTML = `<div class="card muted">${esc(err?.status === 404 ? 'User not found' : (err?.message || 'Could not load profile'))}<br/><a class="btn" href="#/profile">Back</a></div>`;
    });
  }
  import('../api/verification-client.js').then(async (api) => {
    const out = root.querySelector('#accountGenderValue');
    if (!out) return;
    if (!api.isVerificationApiConfigured()) { out.innerHTML = '<span class="chip">Account server not connected</span>'; return; }
    try {
      const g = await api.verificationApi.getGender();
      if (g?.gender) out.innerHTML = `<span class="chip">${esc(GENDER_LABELS[g.gender] || g.gender)} · locked</span>`;
      else { out.innerHTML = '<span class="chip">Not set</span>'; root.querySelector('#accountGenderLegacy').hidden = false; }
    } catch (_) { out.innerHTML = '<span class="chip">Sign in to see</span>'; }
  });
  root.querySelector('#saveAccountGender')?.addEventListener('click', async () => {
    const g = root.querySelector('#accountGender')?.value;
    if (!g) return;
    if (!confirm('Gender can only be set once and cannot be changed. Continue?')) return;
    try { const api = await import('../api/verification-client.js'); await api.verificationApi.setGender(g); toast('Saved · locked'); refresh('#/profile'); }
    catch (err) { toast(err?.code === 'gender_locked' ? 'Gender is locked. Contact Support if it was entered by mistake.' : err?.code === 'api_not_configured' ? 'Account server not connected yet' : (err?.message || 'Could not save')); }
  });
  if (isPikkApiConfigured()) {
    const cachedUser = getState().user;
    if (cachedUser && cachedUser.authSource !== 'backend') {
      clearAuthenticatedUser();
    }
    if (!cachedUser || cachedUser.authSource === 'backend') {
      const probeGen = currentAuthGeneration();
      authApi.me().then((session) => {
        if (!isAuthGenerationCurrent(probeGen)) return; // signed out / switched while in flight
        if (!session?.user) return;
        syncRemoteAuthUser(session.user);
        noteLiveAuthMe(session.user);
        requestMembershipSync();
        root.querySelector('#profileSessionWarning')?.remove();
        const ownerTools = root.querySelector('#profileOwnerTools');
        if (ownerTools && ownerTools.isConnected !== false) {
          const isOwner = Array.isArray(session.roles) && session.roles.includes('owner');
          ownerTools.hidden = !isOwner;
          ownerTools.innerHTML = isOwner ? '<div class="card"><h3>Owner controls</h3><a class="btn primary" href="#/mastermind">PIKK Master Mind</a></div>' : '';
        }
        if (root.querySelector('#pikkLoginForm') || !cachedUser || cachedUser.id !== session.user.id || !cachedUser.emailVerified === !session.user.email_verified) {
          refresh('#/profile');
        }
      }).catch((err) => {
        if (!isAuthGenerationCurrent(probeGen)) return;
        clearLiveAuthMe();
        const ownerTools = root.querySelector('#profileOwnerTools');
        if (ownerTools) { ownerTools.hidden = true; ownerTools.replaceChildren(); }
        if (err?.status === 401 && cachedUser?.authSource === 'backend') {
          clearAuthenticatedUser();
          refresh('#/profile');
          return;
        }
        if (err?.status !== 401) console.warn('PIKK auth session check failed', err);
      });
    }
  }
  root.querySelector('#signupAccountBtn')?.addEventListener('click', async () => {
    const gender = root.querySelector('#signupGender')?.value || '';
    if (!gender) { toast('Choose your gender. It cannot be changed later.'); return; }
    // AG-1: a new signup supersedes any older in-flight /auth/me probe (old cookie) before and after the request.
    const signupGen = invalidateAuthProbes();
    try {
      const result = await authApi.signup({
        gender,
        displayName: root.querySelector('#signupDisplay')?.value?.trim(),
        handle: root.querySelector('#signupHandle')?.value?.trim(),
        email: root.querySelector('#signupEmail')?.value?.trim(),
        password: root.querySelector('#signupPassword')?.value || '',
        inviteCode: root.querySelector('#signupInviteCode')?.value?.trim() || '',
      });
      if (!isAuthGenerationCurrent(signupGen)) return; // signed out / superseded while the signup was pending
      invalidateAuthProbes(); // probes started while the signup was pending may still carry the old cookie
      syncRemoteAuthUser(result.user);
      noteLiveAuthMe(result.user);
      toast(result.user?.email_verified ? 'Account created' : 'Account created · email verification pending');
      refresh('#/profile');
    } catch (err) {
      if (err?.code === 'beta_invite_required') {
        const invite = root.querySelector('#signupBetaInvite');
        if (invite) invite.open = true;
        root.querySelector('#signupInviteCode')?.focus();
      }
      toast(err?.message || 'Could not create account');
    }
  });
  let signingIn = false;
  let loginRetryUntil = 0;
  async function signIn(event) {
    event.preventDefault();
    if (signingIn) return;
    if (Date.now() < loginRetryUntil) {
      const status = root.querySelector('#loginStatus');
      if (status) status.textContent = 'Please wait ' + Math.ceil((loginRetryUntil - Date.now()) / 1000) + ' seconds before trying again.';
      return;
    }
    const loginForm = root.querySelector('#pikkLoginForm');
    if (loginForm?.reportValidity && !loginForm.reportValidity()) return;
    signingIn = true;
    const loginBtn = root.querySelector('#loginAccountBtn');
    if (loginBtn) loginBtn.disabled = true;
    const loginStatus = root.querySelector('#loginStatus');
    if (loginStatus) loginStatus.textContent = 'Signing in…';
    try {
      await authApi.login({
        email: root.querySelector('#loginEmail')?.value?.trim(),
        password: root.querySelector('#loginPassword')?.value || '',
      });
      const loginGen = invalidateAuthProbes(); // a new sign-in supersedes any older in-flight probe
      const session = await authApi.me();
      if (!isAuthGenerationCurrent(loginGen)) return; // signed out again before /auth/me returned
      syncRemoteAuthUser(session.user);
      noteLiveAuthMe(session.user);
      requestMembershipSync();
      toast('Signed in');
      refresh('#/profile');
    } catch (err) {
      let message = err?.status === 401 ? 'Sign-in could not be confirmed. Check your login and try again.' : (err?.message || 'Could not sign in');
      if (err?.status === 429) {
        const seconds = signInRetrySeconds(err);
        loginRetryUntil = Date.now() + seconds * 1000;
        message = 'Sign-in is temporarily rate limited. Wait ' + seconds + ' seconds, then try once. Do not create another account.';
      }
      if (loginStatus) loginStatus.textContent = message;
      toast(message);
    } finally {
      signingIn = false;
      if (loginBtn) loginBtn.disabled = false;
    }
  }
  root.querySelector('#pikkLoginForm')?.addEventListener('submit', signIn);
  root.querySelector('#loginAccountBtn')?.addEventListener('click', signIn);
  root.querySelector('#resendVerifyBtn')?.addEventListener('click', async () => {
    try {
      const r = await authApi.resendVerification();
      const delivery = r?.verification?.delivery;
      if (delivery === 'email_sent') toast('Verification email sent');
      else if (delivery === 'already_verified') toast('Email is already verified');
      else if (delivery === 'email_provider_not_configured') toast('Verification email service is not configured yet');
      else if (delivery === 'email_send_failed') toast('Verification email could not be sent');
      else toast('Verification request created');
    } catch (err) {
      toast(err?.message || 'Could not resend verification email');
    }
  });
  root.querySelector('#signoutBtn')?.addEventListener('click', async () => {
    if (!isPikkApiConfigured()) { // demo mode: local only, unchanged
      clearLiveAuthMe();
      clearAuthenticatedUser();
      toast('Signed out');
      refresh('#/profile');
      return;
    }
    const { message } = await signOutBackendSession(); // invalidates probes before POST /auth/logout; clears locally even on error
    toast(message);
    refresh('#/profile');
  });

  root.querySelector('#saveProfile')?.addEventListener('click', async () => {
    const current = getState().user;
    const bio = root.querySelector('#editBio')?.value || '';
    const avatar = root.querySelector('#editAvatar')?.value || '';
    if (current?.authSource === 'backend' && isPikkApiConfigured()) {
      try {
        const result = await accountApi.updateProfile({
          displayName: current.username || current.handle,
          bio,
          avatarUrl: avatar,
        });
        syncRemoteAuthUser(result.user);
        toast('Profile saved to PIKK');
        refresh('#/profile');
      } catch (err) {
        toast(err?.message || 'Could not save profile');
      }
      return;
    }
    const r = updateProfile({ bio, avatar });
    if (r.error) return toast('Sign in required');
    toast('Profile saved locally');
    refresh('#/profile');
  });
  root.querySelector('#pubFollow')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const uid = btn.dataset.uid;
    const on = btn.dataset.on === '1';
    const r = on ? unfollowUser(uid) : followUser(uid);
    if (r.error) return toast('Sign in to follow');
    toast(on ? 'Unfollowed' : 'Following');
    refresh(profileRouteHref(uid));
  });
  root.querySelector('#toggleAdmin')?.addEventListener('click', () => {
    const on = !isAdmin();
    const r = setAdminRole(on);
    if (r.error) return toast('Sign in required');
    toast(on ? 'Demo Admin enabled' : 'Admin revoked');
    refresh('#/profile');
  });
}
