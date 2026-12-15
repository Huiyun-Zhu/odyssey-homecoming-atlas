# Nostoi Atlas: Mapping the Return from Troy

An interactive atlas for the Return from Troy project, exploring the homeward journeys of Odysseus, Agamemnon, Nestor, Diomedes, Menelaus and Ajax the Lesser. It brings together ancient passages, proposed locations and scholarly interpretations so readers can explore how different readings change the map.

## Exploring the atlas

- Select a hero to follow a homecoming route and explore its narrative stops.
- Switch between route reconstructions or compare candidate locations for a stop.
- Open a place card to read its textual evidence, proposed identifications and limitations.
- Visit **Method & sources** for an explanation of the map and its principal sources.

The routes are approximate reconstructions, and some coordinates are working estimates or proxies. The accompanying report discusses the sources, methods and limitations in more detail.

**Live atlas:** https://odyssey-homecoming-atlas.lovable.app

## Run locally

Install a recent Node.js LTS release and npm, then run these commands in the project directory:

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. To stop the server, press `Ctrl+C`. To create a production build, run `npm run build`; to run the tests, use `npm test`.

## Project structure

- `src/data/` contains the heroes, narrative stages, candidate locations, routes and evidence.
- `src/components/atlas/` contains the map and atlas interface.
- `src/routes/` contains the atlas and methodology pages.

The site uses React, TanStack Start, Vite and Leaflet, with OpenStreetMap as its base map. The project was developed with assistance from Lovable; its configuration remains in the repository for the connected editor and hosting setup.
