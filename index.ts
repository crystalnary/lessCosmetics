/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import definePlugin, { OptionType } from "@utils/types";

const settings = definePluginSettings({
    disableProfileEffects: {
        type: OptionType.BOOLEAN,
        description: "Hides animated profile effects from user profiles and popouts",
        default: true,
    },
    disableAvatarDecorations: {
        type: OptionType.BOOLEAN,
        description: "Hides avatar decorations (animated frames, rings, etc.) from user avatars",
        default: true,
    },
    disableProfileDecorations: {
        type: OptionType.BOOLEAN,
        description: "Hides profile decorations and frames from user profiles",
        default: true,
    },
    disableFancyNames: {
        type: OptionType.BOOLEAN,
        description: "Strips custom fonts, colors, and animations from display names, reverting them to plain text",
        default: true,
    },
    disableClanTags: {
        type: OptionType.BOOLEAN,
        description: "Hides guild tags and badges that appear next to usernames",
        default: true,
    },
    disableNameplateBanners: {
        type: OptionType.BOOLEAN,
        description: "Removes the custom nameplate banners shown on user cards",
        default: true,
    },
    disableGradientRoles: {
        type: OptionType.BOOLEAN,
        description: "Flattens gradient role colors to single solid colors",
        default: true,
    },
    disableRoleIcons: {
        type: OptionType.BOOLEAN,
        description: "Hides role icons displayed next to usernames in chat and member list",
        default: true,
    },
    replaceNitroBadge: {
        type: OptionType.BOOLEAN,
        description: "Replaces newer monthly Nitro profile badges with the classic Nitro badge",
        default: true,
    },
    disableExtraProfileBadges: {
        type: OptionType.BOOLEAN,
        description: "Hides selected profile badges like Orb, Quests, HypeSquad, and Level badges",
        default: true,
    },
});

export default definePlugin({
    name: "LessCosmetics",
    description: "Lets you strip away modern Discord cosmetics — profile effects, clan tags, nameplate banners, gradient roles, role icons — for a cleaner experience.",
    authors: [
        {
            name: "Crystal",
            id: 1164868772545450025n,
        },
    ],
    settings,

    start() {
        this.styleElement = document.createElement("style");
        this.styleElement.id = "lesscosmetics-styles";
        this.styleElement.textContent = this.getCSS();
        document.head.appendChild(this.styleElement);
    },

    stop() {
        this.styleElement?.remove();
    },

    getCSS() {
        let css = "";

        if (settings.store.disableProfileEffects) {
            css += `
                [class*="profileEffect"],
                [class*="ProfileEffect"] {
                    display: none !important;
                }
            `;
        }

        if (settings.store.disableAvatarDecorations) {
            css += `
                [class*="avatarDecoration"] {
                    display: none !important;
                }
            `;
        }

        if (settings.store.disableProfileDecorations) {
            css += `
                [class*="profileFrameMask__"],
                [class*="profileFrameLayer__"] {
                    display: none !important;
                }
            `;
        }

        if (settings.store.disableFancyNames) {
            css += `
                [style*="--custom-display-name-styles"]:has(> [data-username-with-effects]) {
                    --custom-display-name-styles-main-color: unset !important;
                    --custom-display-name-styles-light-1-color: unset !important;
                    --custom-display-name-styles-light-2-color: unset !important;
                    --custom-display-name-styles-dark-1-color: unset !important;
                    --custom-display-name-styles-dark-2-color: unset !important;
                    --custom-display-name-styles-toon-stroke-color: transparent !important;
                    --custom-display-name-styles-neon-stroke-color: transparent !important;
                    --custom-display-name-styles-font-opacity: 1 !important;
                    perspective: none !important;
                }
                :is(
                    [style*="--custom-display-name-styles"]:has(> [data-username-with-effects]),
                    [class*="dnsFont_"]
                ) {
                    font-family: inherit !important;
                    -webkit-text-stroke: 0 transparent !important;
                    paint-order: normal !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }
                [style*="--custom-display-name-styles"] > [data-username-with-effects] {
                    color: inherit !important;
                    background-image: none !important;
                    -webkit-background-clip: unset !important;
                    background-clip: unset !important;
                    -webkit-text-fill-color: unset !important;
                }
                [class*="animated_"][style*="--custom-display-name-styles"]:has(> [data-username-with-effects]),
                [class*="animated_"][style*="--custom-display-name-styles"]:has(> [data-username-with-effects]) *,
                [class*="animated_"][style*="--custom-display-name-styles"]:has(> [data-username-with-effects]) *::before,
                [class*="animated_"][style*="--custom-display-name-styles"]:has(> [data-username-with-effects]) *::after {
                    animation: none !important;
                }
            `;
        }

        if (settings.store.disableClanTags) {
            css += `
                span:not([class]):has(> [class*="chipletContainer"][class*="guildTag_"]),
                span:not([class]):has(> [class*="chipletContainer"] img[src*="/clan-badges/"]),
                [class*="chipletContainer"][class*="guildTag_"],
                [class*="chipletContainer"]:has(img[src*="/clan-badges/"]) {
                    display: none !important;
                }
            `;
        }

        if (settings.store.disableNameplateBanners) {
            css += `
                [class*="childContainer_"][class*="nameplated_"] > [class*="container_"]:first-child {
                    display: none !important;
                }
                [class*="nameplateBanner_"],
                [class*="nameplate_"]:not([class*="nameplated_"]) {
                    display: none !important;
                }
                [class*="interactive_"] > [class*="container_"][aria-hidden="true"] {
                    display: none !important;
                }
                [class*="nameplated_"] {
                    --custom-nameplate: transparent !important;
                    --custom-nameplate-neutral: transparent !important;
                    --custom-nameplate-neutral-hovered: transparent !important;
                }
            `;
        }

        if (settings.store.disableGradientRoles) {
            css += `
                [class*="usernameGradient_"] {
                    background: none !important;
                    -webkit-background-clip: unset !important;
                    background-clip: unset !important;
                    -webkit-text-fill-color: var(--custom-gradient-color-1) !important;
                    color: var(--custom-gradient-color-1) !important;
                }
                [class*="animateGradient_"],
                [class*="threeColorGradient_"] {
                    background: none !important;
                    animation: none !important;
                }
            `;
        }

        if (settings.store.disableRoleIcons) {
            css += `
                img[class*="roleIcon_"] {
                    display: none !important;
                }
                h3[class*="header_"] > [class*="headerText_"]:has(img[class*="roleIcon_"]) {
                    margin-right: 0.25rem !important;
                }
            `;
        }

        if (settings.store.replaceNitroBadge) {
            css += `
                [aria-label="User Badges"][role="group"] a[aria-label^="Subscriber since"]:not(:has(img[src*="2ba85e8026a8614b640c2837bcdfe21b"])) img {
                    content: url("https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png") !important;
                }
            `;
        }

        if (settings.store.disableExtraProfileBadges) {
            css += `
                [aria-label="User Badges"][role="group"] :is(
                    a[aria-label="Collected the Orb Profile Badge"],
                    a[aria-label^="Level "][aria-label$=" Reached"],
                    a[aria-label="Completed a Quest"],
                    a[aria-label^="HypeSquad "]
                ) {
                    display: none !important;
                }
            `;
        }

        return css;
    },
});
