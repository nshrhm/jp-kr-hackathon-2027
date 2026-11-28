.PHONY: check

check:
	node --check templates/ai-studio/app.js
	uv run python checks/check_bike_share.py
	node --check templates/pwa/app.js
	node --check templates/pwa/sw.js
	node checks/check_harbor.mjs
	uv run python checks/check_materials.py
