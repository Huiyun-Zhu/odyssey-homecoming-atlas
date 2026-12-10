# Odyssey Homecoming Atlas

The project information is documented in Overleaf: https://www.overleaf.com/project/68476146749967b7fd1d8c7f. The project primarily examines the Odyssey and the homeward journeys of seven heroes. We need a website for the Return from Troy project, with the following requirements for the interactive map and report.

## 1. What should the website present?

We want an interactive map that users can click through and switch between views. It should show the routes taken by different heroes returning from Troy, as well as how different interpretations of the same narrative episode change the map. Users should be able to follow a hero's voyage or click a location to see why it has been placed there.

The list of heroes needs to be agreed upon first. The project brief names six heroes, while the current Overleaf report includes seven after adding Philoctetes. The website and report must use the same final list of heroes.

## 2. How should the map work?

Users switch heroes at the top and hypotheses in the sidebar. Selecting a hero displays a default main route. The sidebar lists that hero's alternative route reconstructions and location hypotheses, which users can switch between as needed.

The main view focuses on the Mediterranean, with zooming and panning available. If a hypothesis places a location outside the Mediterranean, selecting it should automatically adjust the map view. An overview can display all heroes' routes, while a single-hero view shows only that hero's relevant locations to avoid overlapping markers.

Clicking a location reveals its evidence. The information card first displays the relevant passage from the classical text and its citation, followed by candidate locations, their proponents, and supporting evidence, such as quotations from academic papers, archaeological findings, geographical conditions, or local cultural traditions. It should also explain the limits of what the evidence supports.

Multiple candidate locations for the same stop should be linked to a single narrative node. For example, different scholars may place one of Odysseus's stops on widely separated islands. Users should be able to select that stop and switch between candidate locations in the sidebar, making the map move to the selected location. A "Compare candidates" option can also display several candidates simultaneously.

Whole-route reconstructions should be displayed separately from single-location hypotheses. Some scholars reconstruct an entire voyage, which can be offered as a selectable route. Studies that discuss only one location should appear as candidates under the relevant stop. Locations explicitly named in the text, conjectural locations, and inferred voyage segments should use distinct marker or line styles.

## 3. How should the website and report divide the work?

Mapping is the core task. First, organize each hero's locations, coordinates, textual passages, hypotheses, and evidence. Then use the same dataset to develop both the website and the report. The website enables exploration and comparison; the report explains how locations were selected, routes constructed, distances and sailing times compared, and what limitations apply to the conclusions. Once the website is complete, selected screenshots of key interactions can be included in the report.

Code and map data should be kept together on GitHub. The report is written collaboratively in Overleaf. A chapter template can be shared so that everyone follows the same structure:

Text and homecoming overview → Known locations → Candidate locations and evidence → Route and distance comparison → Conclusions and limitations.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://odyssey-homecoming-atlas.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/12002311-e8a6-4f61-b3a7-8a77ad261f7f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
