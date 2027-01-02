import { notFound } from "next/navigation";
import { GAMES } from "@/app/data/games";
import GamePlayer from "@/components/GamePlayer";

export function generateStaticParams() {
  return GAMES.map((game) => ({ id: game.id }));
}

export default async function PlayPage({ params }: PageProps<"/games/[id]/play">) {
  const { id } = await params;
  const game = GAMES.find((g) => g.id === id);
  if (!game) notFound();

  return <GamePlayer key={game.id} game={game} />;
}
