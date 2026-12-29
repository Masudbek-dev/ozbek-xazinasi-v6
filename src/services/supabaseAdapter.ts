/**
 * Clean integration point for the existing O‘ZBEK XAZINASI Supabase project.
 *
 * IMPORTANT:
 * - Do NOT create a second database.
 * - Do NOT hardcode API keys or service-role secrets in client code.
 * - Keep sensitive writes and admin session verification behind server-side routes.
 */

export const EXISTING_SUPABASE_TABLES = [
  'admin_profiles',
  'articles',
  'books',
  'categories',
  'historical_figures',
  'historical_maps',
  'map_markers',
  'site_settings',
  'translations',
  'games',
  'game_levels',
  'chess_piece_sets',
  'chess_pieces',
  'chess_themes',
] as const;

export type SupabaseTableName = (typeof EXISTING_SUPABASE_TABLES)[number];

export interface SupabaseAdapterStatus {
  mode: 'local_preview' | 'connected';
  configuredUrl: boolean;
  mappedTables: number;
  futureModuleTables: string[];
}

export function getSupabaseAdapterStatus(): SupabaseAdapterStatus {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  return {
    mode: url && url.startsWith('https://') ? 'connected' : 'local_preview',
    configuredUrl: Boolean(url && url.startsWith('https://')),
    mappedTables: EXISTING_SUPABASE_TABLES.length,
    futureModuleTables: [
      'games',
      'game_levels',
      'chess_piece_sets',
      'chess_pieces',
      'chess_themes',
    ],
  };
}

/**
 * Future read/write contract that mirrors the existing Supabase schema.
 * Wire to a server proxy (/api/*) or authenticated client once credentials are supplied.
 */
export interface HeritageDataProvider {
  fetchTable<T>(table: SupabaseTableName): Promise<T[]>;
  exportSnapshotJson(): string;
}
