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
        this.styleElement.id = "sobercord-styles";
        this.styleElement.textContent = this.getCSS();
        document.head.appendChild(this.styleElement);
        console.log("Sobered up!");
    },

    stop() {
        this.styleElement?.remove();
        console.log("Sobered down!");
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

        if (settings.store.disableFancyNames) {
            css += `
                [style*="--custom-display-name-styles"] {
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
                [class*="dnsFont"],
                [class*="toon_"] {
                    font-family: inherit !important;
                    -webkit-text-stroke-width: 0 !important;
                    -webkit-text-stroke-color: transparent !important;
                    paint-order: normal !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }
                [style*="--custom-display-name-styles"] [class*="innerContainer"] {
                    color: inherit !important;
                    background-image: none !important;
                    -webkit-background-clip: unset !important;
                    background-clip: unset !important;
                    -webkit-text-fill-color: unset !important;
                }
                [class*="animated_"][style*="--custom-display-name-styles"],
                [class*="animated_"][style*="--custom-display-name-styles"] *,
                [class*="animated_"][style*="--custom-display-name-styles"] *::before,
                [class*="animated_"][style*="--custom-display-name-styles"] *::after {
                    animation: none !important;
                }
            `;
        }

        if (settings.store.disableClanTags) {
            css += `
                [class*="guildTagContainer"],
                [class*="clanTag"],
                [class*="chipletContainer"][aria-label*="Server Tag"] {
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
            `;
        }

        return css;
    },
});
