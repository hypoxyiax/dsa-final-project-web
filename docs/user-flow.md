DRRM SYSTEM USER FLOW — NORMAL DASHBOARD ENTRY
============================================================

SCENARIO
The first screen presented to the user is Main Dashboard.
Main Dashboard - After Typhoon is an alternative, event-dependent entry
screen, not a screen that must follow the normal dashboard.
Sections 1-38 describe the Desktop page. The ADMIN VIEW section at the end
describes the Desktop - Admin page. Mobile is not covered.

HOW TO READ THIS DOCUMENT
-> means a screen destination.
[UNCONNECTED] means no functional connection was found.
[STATE ONLY] means an on-screen change, not another screen.
[CONFLICT] means the label and background have different actions.
[BLOCKED] means the described sequence cannot currently be completed.
[CURRENT] means the active tab has no outgoing navigation action.
Screen numbers below are an inventory order within branches, not a claim
that users must visit every screen in one linear sequence.

ENTRY AND MAIN BRANCHES
1. Main Dashboard
   -> demographic card -> 2. Main Dashboard- Demographics
   -> weather card -> 3. Main Dashboard - During Typhoon
   -> expand-map icon -> 4. Main Dashboard - Open Barangay Map
   -> global Evacuation Plans -> 5. Evacuation Plans
   -> global Historical Records -> 6. Historical Records
   -> global Incident Report -> 7. Incident Report - 01
   -> hotline More -> 18. Hotlines - POLICE
   -> global Information Center -> 23. Information Center - Dashboard

IMPORTANT ENTRY RULE
The normal scenario begins at Main Dashboard, as requested, regardless
of the starting point previously configured in the inspected prototype.
This document does not itself change the prototype's configured start.
The event that selects the alternative dashboard is a product rule supplied
by the user; no particular event trigger or detection mechanism is assumed.

SHARED GLOBAL NAVIGATION (G)
Shown on full desktop screens, normally collapsed to icons:
- Home -> Main Dashboard.
- Evacuation Plans -> Evacuation Plans.
- Historical Records -> Historical Records.
- Incident Report -> Incident Report - 01.
- Information Center -> Information Center - Dashboard.
The actual screen-navigation connections are on the expanded sidebar.
Collapsed-icon clicks generally change the sidebar state only.
EXCEPTION: Historical Records uses a different sidebar with no connected
screen destinations for any of the five items.
Popups do not have their own global navigation.

1. MAIN DASHBOARD
Navigation: G; local hotline tabs Flood, Fire, Crime, Rescue, More.
Buttons and controls:
- Population -> Main Dashboard- Demographics.
- Senior Citizens -> Main Dashboard- Demographics.
- Person With Disability -> Main Dashboard- Demographics.
- Pregnant Women -> Main Dashboard- Demographics.
- Weather card -> Main Dashboard - During Typhoon.
- Weather left/right arrows -> weather-card variants [STATE ONLY].
- Expand-map icon -> Main Dashboard - Open Barangay Map.
- Map Layers -> expand/collapse layer selector [STATE ONLY].
- Safe Zones / Danger Zones / Evacuation Zones -> selector states [STATE ONLY].
- Flood / Fire / Crime / Rescue -> hotline-category states [STATE ONLY].
- More -> Hotlines - POLICE.
- Submit an Incident Report [UNCONNECTED]. Use global Incident Report instead.
- Download Map [UNCONNECTED].
- Hotline copy icons [UNCONNECTED].
- Visible map zoom/location controls: no working prototype connection.
- Nearest-evacuation entries: no connected detail screens.

2. MAIN DASHBOARD- DEMOGRAPHICS
Navigation: G; Flood, Fire, Crime, Rescue, More hotline tabs.
Buttons:
- Exit -> Main Dashboard.
- Weather card -> Main Dashboard - During Typhoon.
- Weather arrows -> local weather states [STATE ONLY].
- Expand-map icon -> Main Dashboard - Open Barangay Map.
- Map Layers and zone selectors -> local selector states [STATE ONLY].
- Flood / Fire / Crime / Rescue -> local hotline states [STATE ONLY].
- More -> Hotlines - POLICE.
- Submit an Incident Report / Download Map / hotline copy icons [UNCONNECTED].
- Map zoom/location controls: no working connection.
- Demographic cards: no further drill-down connection on this screen.

3. MAIN DASHBOARD - DURING TYPHOON
Navigation: G; Flood, Fire, Crime, Rescue, More hotline tabs.
Buttons:
- Exit -> Main Dashboard.
- Expand-map icon -> Main Dashboard - Open Barangay Map.
- Flood / Fire / Crime / Rescue / More -> local hotline states [STATE ONLY].
  Unlike the normal dashboard, More has no hotline-screen destination here.
- Today / 3-Day / 7-Day Forecast [UNCONNECTED].
- Celsius / Fahrenheit selectors [UNCONNECTED].
- Submit an Incident Report / Download Map / hotline copy icons [UNCONNECTED].
- Map controls: no working prototype connection.
This is a weather-detail branch, not an automatic transition to the
after-typhoon entry scenario.

4. MAIN DASHBOARD - OPEN BARANGAY MAP
Navigation: G; background dashboard hotline tabs.
Buttons:
- Exit -> Main Dashboard.
- Map Layers, in either map view -> selector open/closed [STATE ONLY].
- Safe Zones / Danger Zones / Evacuation Zones -> local selectors [STATE ONLY].
- Expand-map icon -> this same screen [SELF-LOOP].
- Download Map, both visible versions [UNCONNECTED].
- Background Flood / Fire / Crime / Rescue -> local hotline states [STATE ONLY].
- Background More -> Hotlines - POLICE.
- Background Submit an Incident Report / copy icons [UNCONNECTED].
- Map zoom/location controls: no working prototype connection.

5. EVACUATION PLANS
Navigation: G.
Buttons and selectable entries:
- Emergency Hotlines [UNCONNECTED].
- Map + / - [UNCONNECTED].
- Divine Mercy Chapel / Barangay Hall / Bacacay East Central School:
  no connected detail screens.

6. HISTORICAL RECORDS
Navigation shown: Home, Evacuation Plans, Historical Records,
Incident Report, Information Center — all lack screen destinations here.
Buttons/controls:
- All years [UNCONNECTED].
- Search by typhoon name... [UNCONNECTED].
- Super Typhoon Uwan / Typhoon Pepito / Severe Tropical Storm Kristine /
  Typhoon Carina entries: no connected destination.
- View affected areas [UNCONNECTED].
There is no working outgoing screen-navigation route from this screen.

INCIDENT-REPORTING BRANCH
Intended content order:
7 -> 8 -> 9 -> 10 -> 11 -> 12 -> 14, with tracking available separately.
Actual forward connections stop advancing at screens 9 and 10.
All full report screens use G and show New Report / Track Status tabs.
New Report is current on form screens; it has no separate reset action.

7. INCIDENT REPORT - 01 — REPORTER INFORMATION
Navigation: G; New Report [CURRENT]; Track Status -> screen 13.
- Continue -> Incident Report - 02.
- Confidentiality checkbox [UNCONNECTED].

8. INCIDENT REPORT - 02 — INCIDENT & PRIORITY
Navigation: G; New Report [CURRENT]; Track Status -> screen 13.
- Continue -> Incident Report - 03.1.
- Back -> Incident Report - 01.
- FIRE / CRIME / MEDICAL / RESCUE / UTILITY / OTHER [UNCONNECTED].
- CRITICAL / HIGH / MEDIUM / LOW choices [UNCONNECTED].

9. INCIDENT REPORT - 03.1 — AUTHORITIES / HOTLINE PROMPT
Navigation: G; New Report [CURRENT]; Track Status -> screen 13.
- YES -> Incident Report - 03.2.
- NO: no outgoing action; already displayed as selected.
- Continue -> Incident Report - 03.1 [SELF-LOOP].
- Back label -> Incident Report - 02.
- Back background -> Incident Report - 01 [CONFLICT].
- Suggested hotline call/copy targets [UNCONNECTED].

10. INCIDENT REPORT - 03.2 — LOCATION, DATE AND TIME
Navigation: G; New Report [CURRENT]; Track Status -> screen 13.
- Continue -> Incident Report - 03.1, not the hazards screen.
- Back -> Incident Report - 03.1.
- NO -> Incident Report - 03.1.
- YES: current selection, no outgoing action.
[BLOCKED] Screens 9 and 10 loop; neither opens screen 11.

11. INCIDENT REPORT - 03.3 — DETAILS AND HAZARDS
Not reachable from the earlier connected reporting steps.
Navigation: G; New Report [CURRENT]; Track Status [UNCONNECTED].
- Continue label -> Incident Report - 03.4.
- Continue background -> Incident Report - 03.1 [CONFLICT].
- Back -> Incident Report - 03.2.
- + Trapped Individuals / + Blocked Road / + Downed Power Line /
  + Rising Flood Water / + Active fire/smoke [UNCONNECTED].

12. INCIDENT REPORT - 03.4 — PHOTO / VIDEO EVIDENCE
Navigation: G; New Report [CURRENT]; Track Status [UNCONNECTED].
- Submit background -> Submitted Incident Report - Pop up (Critical).
- Submit label -> no action [CONFLICT / UNCONNECTED LABEL].
- Back -> Incident Report - 03.3.
- + Load Sample Media [UNCONNECTED].

13. INCIDENT REPORT - TRACK STATUS
Navigation: G; New Report -> Incident Report - 01; Track Status [CURRENT].
- All Statuses dropdown [UNCONNECTED].
- Search Ticket ID or Purok [UNCONNECTED].
- Incident-ticket cards: no connected detail screen.

14. SUBMITTED INCIDENT REPORT - POP UP — CRITICAL
Navigation: none. Reached by full-screen navigation, not as an overlay.
- Copy Reference [UNCONNECTED].
- Track Status [UNCONNECTED].
- DONE - Return to Form [UNCONNECTED].
No working return-to-form route.

15. SUBMITTED POP UP — HIGH PRIORITY
Navigation: none. No incoming connection.
- Copy Reference / Track Status / DONE - Return to Form [UNCONNECTED].

16. SUBMITTED POP UP — MEDIUM PRIORITY
Navigation: none. No incoming connection.
- Copy Reference / Track Status / DONE - Return to Form [UNCONNECTED].

17. SUBMITTED POP UP — LOW PRIORITY
Navigation: none. No incoming connection.
- Copy Reference / Track Status / DONE - Return to Form [UNCONNECTED].
Priority selections do not currently choose between confirmation variants.

HOTLINE BRANCH
Navigation on each screen: G plus these local tabs:
Police -> screen 18; Medical -> 19; Fire -> 20; Rescue -> 21; Barangay -> 22.
Every non-current tab navigates to its matching screen.
The current tab has no outgoing action.

18. HOTLINES - POLICE
- Call and Copy for National Emergency Hotline, Bacacay Municipal Police
  Station, PNP Albay Hotline, PNP Bacacay Hotline: all [UNCONNECTED].
- Search for hotlines... [UNCONNECTED].

19. HOTLINES - MEDICAL
- Call and Copy for Provincial Health Office, Philippine Red Cross,
  Albay Emergency Medical Services, Philippine Red Cross Albay Hotline:
  all [UNCONNECTED].
- Search [UNCONNECTED].

20. HOTLINES - FIRE
- Call and Copy for the displayed BFB Albay Hotline and BFP Bacacay Hotline:
  all [UNCONNECTED].
- Search [UNCONNECTED].

21. HOTLINES - RESCUE
- All Call and Copy buttons [UNCONNECTED].
- Cards repeat National Emergency Hotline and Bacacay Municipal Police Station.
- Search [UNCONNECTED].

22. HOTLINES - BARANGAY
- All Call and Copy buttons [UNCONNECTED].
- Cards repeat National Emergency Hotline and Bacacay Municipal Police Station.
- Search [UNCONNECTED].
No hotline Call button currently opens a dial action.

INFORMATION-CENTER BRANCH
Navigation set C, shown alongside G:
Home -> Information Center - Dashboard.
Typhoon -> Information Center - Typhoon.
Volcanic -> Information Center - Volcanic.
Landslide -> Information Center - Landslide.
Flood -> Information Center - Flood.
Earthquake -> Information Center - Earthquake.
Fire -> Information Center - Fire.
On guide screens, each non-current tab leads to the matching guide;
the current tab has no outgoing destination.

23. INFORMATION CENTER - DASHBOARD
Navigation: G + C; local Home [CURRENT].
- Wounded and bleeding -> screen 24.
- Hands-only CPR -> screen 25.
- Choking -> screen 26.
- Bone fracture & sprains -> screen 27.
- Thermal burns -> screen 28.
- See More Hotlines -> Hotlines - POLICE.
- Weather-update arrows -> news-card variants [STATE ONLY].
- Disaster-awareness arrows -> educational-card variants [STATE ONLY].
- Emergency Go-Bag checkboxes -> checked/unchecked [STATE ONLY].
- Emergency-hotline copy icons [UNCONNECTED].

24. INFORMATION CENTER - WOUNDED AND BLEEDING
Navigation: G + C shown behind the modal-style panel.
- Close X -> Information Center - Dashboard.
- Local Fire tab -> Information Center - Fire.
- Local Home has no outgoing action.
- Local Typhoon / Volcanic / Landslide / Flood / Earthquake tabs lack
  screen destinations; some change navigation appearance only.

25. INFORMATION CENTER - HANDS ONLY CPR
Navigation: G + C behind panel; disaster tabs connect; local Home unconnected.
- Close X -> Information Center - Dashboard.

26. INFORMATION CENTER - CHOKING
Navigation: G + C behind panel; disaster tabs connect; local Home unconnected.
- Close X -> Information Center - Dashboard.

27. INFORMATION CENTER - BONE FRACTURE AND SPRAINS
Navigation: G + C behind panel; disaster tabs connect; local Home unconnected.
- Close X -> Information Center - Dashboard.

28. INFORMATION CENTER - THERMAL BURNS
Navigation: G + C behind panel; disaster tabs connect; local Home unconnected.
- Close X -> Information Center - Dashboard.

CONTROLS COMMON TO SCREENS 24-28
The five background first-aid buttons retain the destinations listed on
screen 23. Background arrows and checkboxes retain local-state behavior.
The background See More Hotlines button has no screen destination here.
All five detail screens display a Wounded and bleeding heading despite
their different screen names.

29. INFORMATION CENTER - TYPHOON
Navigation: G + C.
- BEFORE / DURING / AFTER -> local guide phase states, not another screen.
- Download PDF [UNCONNECTED].

30. INFORMATION CENTER - VOLCANIC
Navigation: G + C.
- BEFORE / DURING / AFTER -> local guide phase states.
- Download PDF [UNCONNECTED].

31. INFORMATION CENTER - LANDSLIDE
Navigation: G + C.
- BEFORE / DURING / AFTER -> local guide phase states.
- Download PDF [UNCONNECTED].

32. INFORMATION CENTER - FLOOD
Navigation: G + C.
- BEFORE / DURING / AFTER -> local guide phase states.
- Download PDF [UNCONNECTED].

33. INFORMATION CENTER - EARTHQUAKE
Navigation: G + C.
- BEFORE / DURING / AFTER -> local guide phase states.
- Download PDF [UNCONNECTED].

34. INFORMATION CENTER - FIRE
Navigation: G + C.
- BEFORE / DURING / AFTER -> local guide phase states.
- Download PDF [UNCONNECTED].
PHASE-TAB CAVEAT: some labels change only the phase-selector state;
their backgrounds also change the surrounding guide-content state.

ALTERNATIVE EVENT-DEPENDENT BRANCH — NOT PART OF NORMAL ENTRY
The following screens remain in the inventory for completeness.
The user enters this branch when the system chooses the after-typhoon
scenario, not by a connected automatic transition from Main Dashboard.

35. MAIN DASHBOARD - AFTER TYPHOON
Navigation: G; Flood / Fire / Crime / Rescue / More hotline tabs.
- Demographic cards -> Main Dashboard- Demographics.
- Expand-map icon -> Main Dashboard - Open Barangay Map.
- Relief-goods shortcut, icon-only -> Queue.
- Weather arrows -> local weather states.
- Map Layers / zone selectors -> local selector states.
- Flood / Fire / Crime / Rescue -> local hotline states.
- More -> Hotlines - POLICE.
- Submit an Incident Report / Download Map / copy icons [UNCONNECTED].
- Map zoom/location controls: no working connection.
The event-dependent entry is intentional. Its automatic selection is
not represented by a connected transition in the inspected Desktop flow.

36. QUEUE
Navigation: G.
- Request Relief Goods -> Request Pop up, as an overlay (button darkens on hover).
- Reference-number / Neutral rows -> expand/collapse details [STATE ONLY]:
  Schedule, Site and Queue No. (Figma 895:4947). Each row toggles on its own.
- Search for Reference No. [UNCONNECTED].
- Sponsor left/right arrows [UNCONNECTED].

37. REQUEST POP UP  (Figma 352:187 / 895:4998)
Navigation: none inside the popup; Queue remains underneath.
- Submit Request -> swaps the overlay to Submitted Pop up (relief request).
  Turns navy on hover (Figma 895:5049).
- Cancel / Esc -> closes the overlay and reveals Queue.
- Click to upload Valid ID [UNCONNECTED].
- Full Name / Contact Number / Household Size / optional request fields:
  display-only boxes that show the blue focus border; no typing.

38. SUBMITTED POP UP — RELIEF REQUEST  (Figma 352:221 / 895:5031)
Navigation: none inside the popup.
- Copy Reference [UNCONNECTED].
- Done / Esc -> closes the overlay and reveals Queue. Turns navy on hover.

SUMMARY
Normal entry: Main Dashboard.
Reporting entry: expanded global Incident Report, not the disconnected
Submit an Incident Report dashboard button.
Reporting completion is blocked by the 03.1 / 03.2 loop.
The after-typhoon dashboard is an intentional alternative scenario.
No prototype connections or starting-point settings were changed in
preparing this document.


ADMIN VIEW — DESKTOP - ADMIN PAGE
============================================================
Built under /admin with AdminLayout + AdminSidebar, separate from the
public screens above. Static UI only: no backend, no form logic.
Controls without a destination are [UNCONNECTED] and keep a
// TODO(unconnected) handler. Screens are added here as frames are built.

ADMIN GLOBAL NAVIGATION (A)
Shown on every admin screen, collapsed to icons by default and expanded on
hover, like the public sidebar (same look, states and behavior). Collapsed
icons expand the sidebar; expanded items navigate.
- Home -> /admin/dashboard.
- Evacuation Plans -> /admin/evacuation-plans.
- Historical Records -> /admin/historical-records.
- Incident Report -> /admin/incident-report.
- Information Center -> /admin/information-center.
- Inventory -> /admin/inventory (admin only).
/admin and any unknown /admin path go to /admin/dashboard.

A1. ADMIN DASHBOARD  (/admin/dashboard)
Figma: Admin Dashboard - During Typhoon (895:17480). Admin entry screen.
Navigation: A.
Same as public Main Dashboard: demographic cards row, weather/news carousel
(arrows [STATE ONLY]).
Different from public Main Dashboard:
- No Emergency Hotlines, Incidents counts, Barangay Map or Nearest Evacuation.
- Inventory stat cards: Total Items, Ready Bundles, Low Stock Alert, Deployed.
  No connected destination.
- Incidents panel with detailed cards (type chip, reporter, location,
  preview, time), Figma component 895:6795. Hover expands a card (contact
  and Details From Reporter) and shrinks the others to colored bars; click
  pins it open, click again closes it [STATE ONLY].
  View Report on each card -> /admin/incident-report?report=<ticket id>,
  the matching ticket's Report Review panel (A8).
- Stock Distribution panel: Stock Levels by Category bar and legend;
  Live Activity low-stock alert and activity rows. No connected destination.
Buttons:
- Demographic cards -> A2 Admin Demographics, on the clicked card's tab.
- Weather card -> A3 Admin weather panel.
- Weather arrows -> weather/news slides [STATE ONLY].

A1b. ADMIN DASHBOARD - AFTER TYPHOON  (/admin/dashboard/typhoon)
Figma: 895:21713. Same as A1 with the public Now Serving banner in place of
the weather card, like public /dashboard/typhoon.
- Demographic cards -> A2 under /admin/dashboard/typhoon/demographics.
- Now Serving arrow -> /admin/queue: the public Queue screen (36-38) shown
  in the admin layout, like the A9 shared screens.

A2. ADMIN DEMOGRAPHICS  (/admin/dashboard/demographics?view=...)
Figma: 983:9238. Same panel as public screen 2, over the admin dashboard.
- Tabs -> local tab state. Exit -> the admin dashboard it opened from.

A3. ADMIN WEATHER PANEL  (/admin/dashboard/during-typhoon)
Figma: 895:21963. Same panel as public screen 3, over the admin dashboard.
- Exit -> /admin/dashboard. Other controls as public screen 3.

INVENTORY BRANCH (admin only)
Inventory tabs (T), shown on every Inventory page under the tab bar:
Dashboard -> /admin/inventory/dashboard; Items -> /admin/inventory/items;
Bundles -> /admin/inventory/bundles; Log -> /admin/inventory/log.
Sidebar Inventory -> /admin/inventory, which lands on the Dashboard tab.

A4. INVENTORY - DASHBOARD  (/admin/inventory/dashboard)
Figma: 895:17680. Navigation: A + T; Dashboard tab [CURRENT].
- Overview cards (Total Items, Ready Bundles, Low Stock Alert, Deployed):
  no connected destination.
- Stock Distribution "..." menu [UNCONNECTED].
- Live Activity alert and activity cards: no connected destination.

A5. INVENTORY - ITEMS  (/admin/inventory/items[?category=...])
Figma: 895:17836 (All), 895:17983 (Food & Water),
895:18201 (Medical), 895:18111 (Rescue Gear),
895:18293 (Others, empty).
Navigation: A + T; Items [CURRENT].
- Category chips All / Food & Water / Medical / Rescue Gear / Others ->
  same page filtered by ?category=food|medical|rescue|other (All clears it).
  "N items found" follows the filter.
- Search items [UNCONNECTED].
- Filter & Sort / Export CSV [UNCONNECTED].
- Add -> Add new item popup (895:17618), as an overlay.
- Edit Details -> Edit item popup (895:17649) for that row, as an overlay.
  Popups: fields are display-only; Cancel / Exit / Esc close;
  Add item / Save Changes close [UNCONNECTED]. The third field's label is
  "Expiration date" (the design repeats "SKU code").

A6. INVENTORY - BUNDLES  (/admin/inventory/bundles)
Figma: 895:18429. Navigation: A + T; Bundles [CURRENT].
- Ready Bundles summary card; Add -> Add bundle popup (895:19199), as an
  overlay. Popup: fields, checkboxes and − / + are display-only
  [UNCONNECTED]; Cancel / Exit / Esc close; Add bundle closes
  [UNCONNECTED].
- Bundle cards (Family Relief, Emergency Medical, Evacuation Center) with
  Ready / Low Stock pills: no connected destination.

A7. INVENTORY - LOG  (/admin/inventory/log)
Figma: 895:18364. Navigation: A + T; Log [CURRENT].
- Low-stock alert and stock movement cards: no connected destination.

A8. ADMIN INCIDENT REPORT  (/admin/incident-report)
Figma: 1503:9189 (list), 1571:11723 (View Report panel), 1532:12110
(status dropdown). Same screen in the during- and after-typhoon views.
Navigation: A. No New Report / Track Status tabs; any old
/admin/incident-report/... path goes to /admin/incident-report.
- Ticket list: the public Track Status cards (screen 13) with a
  View Report button on each card. Admin-only tickets for the three
  dashboard Incidents (BRGY-2026-090 / 089 / 088) come first.
- The open report is kept in ?report=<ticket id>; closing the panel
  removes it.
- Filter bar (Figma 1503:9189): Search Ticket ID or Purok, and Status /
  Priority / Date dropdowns (menus 1874:10848, 1874:10862, 1874:10870).
  Status: All Statuses, Pending Review, Dispatched, On-Going, Resolved,
  Rejected / Invalid. Priority: All Priorities, CRITICAL (P1) ... LOW (P4).
  Date: All Dates & Times, Today, Last 24 Hours, Earlier / Previous Days.
  Search and dropdowns narrow the mock list [STATE ONLY]; "Showing N of M
  reports" follows them, and an empty result shows a message.
- View Report -> Report Review panel, as a scrollable overlay. Sections:
  reporter information, classification & priority, location / date /
  authorities, hazard tags & description, photo evidence, activity history.
  * Inspect Full Size [UNCONNECTED].
  * Admin Decision / Status dropdown -> opens upward with Pending Review,
    Dispatched, On-Going, Resolved, Rejected / Invalid; picking one changes
    the shown status [STATE ONLY]. Click outside closes it.
  * Cancel / Exit / Esc close the panel.
  * Finish closes the panel [UNCONNECTED].

A9. SHARED SCREENS  (same content as the public view)
Evacuation Plans, Historical Records and Information Center
are the public screens shown in the admin layout, with the same controls and
behavior as public screens 5-34 (imported, not copied):
- /admin/evacuation-plans, /admin/historical-records.
- /admin/information-center, guides (/admin/information-center/:topic) and
  first-aid panels (/admin/information-center/first-aid/:aid).
- /admin/hotlines/:agency, reached from See More Hotlines.
Their links stay under /admin: AdminLayout sets a route base ("/admin")
that the shared screens put in front of their paths (empty on public).
