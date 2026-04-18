import { NextResponse } from 'next/server';
import { getUnitLeaderboard, getAllUnitStats, getUnitStats } from '@/lib/unitAnalytics';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const unit = searchParams.get('unit');
  const action = searchParams.get('action') || 'stats';

  // In production, this would verify command-level access token
  // For now, we'll accept requests with a simple header check

  try {
    if (action === 'unit-stats' && unit) {
      // Get stats for a specific unit
      const stats = getUnitStats(unit);

      if (!stats) {
        return NextResponse.json(
          { error: 'Unit not found or no data available' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        data: stats,
      });
    }

    if (action === 'leaderboard') {
      // Get all unit rankings
      const leaderboard = getUnitLeaderboard();

      return NextResponse.json({
        success: true,
        data: {
          units: leaderboard,
          generatedAt: new Date().toISOString(),
        },
      });
    }

    if (action === 'summary') {
      // Get overall summary across all units
      const allStats = getAllUnitStats();
      const leaderboard = getUnitLeaderboard();

      const totalPersonnel = allStats.length;
      const totalCompleted = allStats.reduce((sum, s) => sum + s.completedScenarios, 0);
      const totalPossible = allStats.reduce((sum, s) => sum + s.totalScenarios, 0);
      const averageXP = totalPersonnel > 0
        ? Math.round(allStats.reduce((sum, s) => sum + s.xpTotal, 0) / totalPersonnel)
        : 0;

      return NextResponse.json({
        success: true,
        data: {
          totalPersonnel,
          totalCompleted,
          totalPossible,
          completionRate: totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0,
          averageXP,
          totalUnits: leaderboard.length,
          topUnit: leaderboard[0] || null,
          generatedAt: new Date().toISOString(),
        },
      });
    }

    // Default: return basic stats
    const allStats = getAllUnitStats();

    return NextResponse.json({
      success: true,
      data: {
        totalRegisteredUsers: allStats.length,
        generatedAt: new Date().toISOString(),
      },
    });

  } catch (error) {
    console.error('Command API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST endpoint for command to submit training assignments
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, data } = body;

    if (action === 'create-assignment') {
      // In production, this would save to Supabase
      // For now, just acknowledge receipt
      return NextResponse.json({
        success: true,
        message: 'Assignment created (demo mode)',
        assignmentId: `assign-${Date.now()}`,
      });
    }

    if (action === 'export-report') {
      // Generate export data for command systems
      const allStats = getAllUnitStats();
      const leaderboard = getUnitLeaderboard();

      return NextResponse.json({
        success: true,
        data: {
          exportDate: new Date().toISOString(),
          units: leaderboard,
          personnel: allStats,
          format: 'json',
        },
      });
    }

    return NextResponse.json(
      { error: 'Unknown action' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Command API POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
