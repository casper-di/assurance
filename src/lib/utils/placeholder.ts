/** Un contenu entre crochets est un emplacement à valider : il ne doit jamais partir dans les données structurées. */
export const isPlaceholder = (value?: string | null): boolean => !value || /\[[^\]]*\]/.test(value);

export const orUndefined = (value?: string | null): string | undefined => (isPlaceholder(value) ? undefined : value!);
