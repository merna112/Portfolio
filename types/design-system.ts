export type DesignSystem = typeof import("../lib/design-system").designSystem;
export type DesignSystemTokens = DesignSystem[keyof DesignSystem];
