# Engineering Optimization Framework v1.0.0
A dependency-free, local engineering decision-screening tool by IGNOREMUSES. This is a bounded first release, not a CAD, FEA, physical optimization or certification system.

## Run
From this directory run `python -m http.server 8080` and visit http://localhost:8080. Edit the example JSON, evaluate and export a proposed Decision Ledger record. No backend or network requests are needed after loading the local files.
Run `node --test test.mjs` with Node 20+.

## Method
Define requirements, criteria with units documented by the project owner, positive weights, bounds and min/max direction, alternatives with measured values and referenced requirement evidence, and risks. Weighted linear normalization ranks only eligible alternatives. Missing/out-of-range values, failed or unverified requirements and open high/critical risks block eligibility. High/critical risk closure requires a reference. Ties sort by ID. Evidence is self-reported; bounds and weights are not validated against engineering standards. Scores are relative to supplied bounds, not proof of optimality. The example is synthetic. No manufacturing approval is implied. Exported decisions remain proposed and import replaces existing Decision Ledger records after confirmation; back up first.

## Governance
See [publication policy](../GOVERNANCE.md) and [methodology](../decisions/engineering-optimization.json). MIT license inherited from repository.
