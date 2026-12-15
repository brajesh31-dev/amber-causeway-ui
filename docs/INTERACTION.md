# Interaction contracts

Route plates: `value` contains {id,required} records. Entry and exit are fixed, required, and always first/last. Intermediate IDs bank, lock, span and yard may occur once in any order. Invalid programmatic writes throw RangeError before mutation. Add inserts before exit. Moving, setting required, adding or removing commits immediately. Carry light previews without changing route data.

Pulse window: assign [cycleMilliseconds,onMilliseconds,maxDutyPercent] with in-range integers. Values with on > cycle are valid editor inputs but return valid=false and withinLimit=false.

Light budget: assign [supplyWatts,fixtureCount,wattsPerFixture,minimumReserveWatts]. Negative remaining and headroom are displayed rather than clamped; only the decorative bar saturates.

All committed user edits emit bubbling, composed amber-change with a fresh value snapshot. Programmatic writes are silent. No control drives equipment.
