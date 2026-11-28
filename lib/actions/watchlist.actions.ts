'use server';

import { revalidatePath } from 'next/cache';
import { connectToDatabase } from '@/database/mongoose';
import { Watchlist } from '@/database/models/watchlist.model';
import { getStockSnapshot } from '@/lib/finnhub';
import { getSessionUser } from '@/lib/session';

export async function isSymbolInWatchlist(
  symbol: string,
  userId?: string
): Promise<boolean> {
  const resolvedUserId = userId ?? (await getSessionUser())?.id;
  if (!resolvedUserId) return false;

  try {
    await connectToDatabase();
    const item = await Watchlist.findOne({
      userId: resolvedUserId,
      symbol: symbol.toUpperCase(),
    }).lean();
    return Boolean(item);
  } catch (error) {
    console.error('isSymbolInWatchlist error:', error);
    return false;
  }
}

export async function addToWatchlist(symbol: string, company: string) {
  const user = await getSessionUser();
  if (!user) return { success: false as const, error: 'Please sign in first.' };

  try {
    await connectToDatabase();
    await Watchlist.updateOne(
      { userId: user.id, symbol: symbol.toUpperCase() },
      {
        $set: { company: company || symbol.toUpperCase() },
        $setOnInsert: { addedAt: new Date() },
      },
      { upsert: true }
    );

    revalidatePath('/watchlist');
    revalidatePath(`/stocks/${symbol.toUpperCase()}`);
    return { success: true as const, added: true };
  } catch (error) {
    console.error('addToWatchlist error:', error);
    return { success: false as const, error: 'Could not add to watchlist.' };
  }
}

export async function removeFromWatchlist(symbol: string) {
  const user = await getSessionUser();
  if (!user) return { success: false as const, error: 'Please sign in first.' };

  try {
    await connectToDatabase();
    await Watchlist.deleteOne({
      userId: user.id,
      symbol: symbol.toUpperCase(),
    });

    revalidatePath('/watchlist');
    revalidatePath(`/stocks/${symbol.toUpperCase()}`);
    return { success: true as const, added: false };
  } catch (error) {
    console.error('removeFromWatchlist error:', error);
    return { success: false as const, error: 'Could not remove from watchlist.' };
  }
}

export async function getWatchlistWithData(): Promise<WatchlistRow[]> {
  const user = await getSessionUser();
  if (!user) return [];

  try {
    await connectToDatabase();
    const items = await Watchlist.find({ userId: user.id })
      .sort({ addedAt: -1 })
      .limit(12)
      .lean();

    const rows = await Promise.all(
      items.map(async (item) => {
        const snapshot = await getStockSnapshot(item.symbol, item.company);
        return {
          symbol: item.symbol,
          company: snapshot.name !== item.symbol ? snapshot.name : item.company,
          addedAt: item.addedAt?.toISOString?.() ?? '',
          price: snapshot.price,
          change: snapshot.change,
          changePercent: snapshot.changePercent,
          marketCap: snapshot.marketCap,
          peRatio: snapshot.peRatio,
          exchange: snapshot.exchange,
          hasLiveData: snapshot.hasLiveData,
        } satisfies WatchlistRow;
      })
    );

    return rows;
  } catch (error) {
    console.error('getWatchlistWithData error:', error);
    return [];
  }
}
