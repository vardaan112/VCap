Family Office Ontology Dataset Pack

This pack is designed for a Palantir Foundry Ontology MVP.

Use these as separate backing datasets:
1. portfolios.csv
2. assets.csv
3. asset_country_exposure.csv
4. weather_signals.csv
5. climate_risk_us_county.csv
6. governance_country_scores.csv
7. geopolitical_event_signals.csv
8. macro_series.csv
9. alerts.csv
10. recommendations.csv

Recommended object-type build order:
Portfolio
Asset
Alert
Recommendation
WeatherSignal
ClimateCountyRisk
GovernanceCountryScore
GeopoliticalEventSignal
MacroSeries
AssetCountryExposure

Important:
- Core portfolio/asset/recommendation data is synthetic and safe for demo use.
- External risk tables are normalized starter datasets shaped for real public sources.
- Replace starter rows with live pipeline outputs once your ingest jobs are ready.
