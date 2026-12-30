import type { NextApiRequest, NextApiResponse } from "next";
import { createClient } from "@supabase/supabase-js";
import type { Match } from "../../lib/bsm";

// Datenbank "Ump_Map". Sie gleicht sich selbst mit BSM ab, hier wird nur gelesen.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! // Publishable/Anon Key, read-only dank RLS-Policy
);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Supabase/PostgREST liefert maximal 1000 Zeilen pro Request, daher
  // seitenweise laden. Die id als zweites Sortierkriterium haelt die
  // Reihenfolge stabil, sonst koennten an Seitengrenzen Spiele fehlen.
  const PAGE_SIZE = 1000;
  const matches: Match[] = [];
  let from = 0;

  while (true) {
    const { data, error } = await supabase
      .from("matches")
      .select(`
        id,
        match_id:match_no,
        season,
        time:starts_at,
        state,
        human_state,
        home_runs,
        away_runs,
        home_team_name:home_team,
        away_team_name:away_team,
        umpires,
        league:leagues(name, acronym, sport, category),
        field:fields(name, street, postal_code, city, lat, lng)
      `)
      .order("starts_at", { ascending: true })
      .order("id", { ascending: true })
      .range(from, from + PAGE_SIZE - 1)
      .returns<Match[]>();

    if (error) {
      console.error(error);
      return res.status(500).json({ error: "Fehler beim Laden der Spiele" });
    }

    matches.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) break;
    from += PAGE_SIZE;
  }

  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
  res.status(200).json(matches);
}
