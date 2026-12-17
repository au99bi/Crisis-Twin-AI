
from ortools.linear_solver import pywraplp


def optimize_resources(available_teams, zones):
    solver = pywraplp.Solver.CreateSolver("SCIP")

    if solver is None:
        raise RuntimeError("OR-Tools solver could not be initialized.")

    allocations = {}

    # Create allocation variables
    for i, zone in enumerate(zones):
        allocations[i] = solver.IntVar(
            0,
            zone["demand"],
            f"teams_zone_{i}"
        )

    # Total teams cannot exceed available teams
    solver.Add(
        sum(allocations[i] for i in range(len(zones)))
        <= available_teams
    )

    # Maximize allocation to higher-priority zones
    solver.Maximize(
        sum(
            allocations[i] * zones[i]["priority"]
            for i in range(len(zones))
        )
    )

    status = solver.Solve()

    if status != pywraplp.Solver.OPTIMAL:
        return {
            "status": "no_optimal_solution",
            "allocations": []
        }

    results = []

    for i, zone in enumerate(zones):
        assigned = int(allocations[i].solution_value())

        results.append({
            "zone": zone["name"],
            "priority": zone["priority"],
            "requested_teams": zone["demand"],
            "allocated_teams": assigned,
            "remaining_demand": zone["demand"] - assigned
        })

    return {
        "status": "optimized",
        "available_teams": available_teams,
        "total_allocated": sum(
            item["allocated_teams"] for item in results
        ),
        "allocations": results,
        "note": "Illustrative optimization using user-provided priorities and demands. Human approval required."
    }
