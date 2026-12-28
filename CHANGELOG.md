# Changelog

All notable changes to this software. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- The cost per canister in a plant's record (SD-152). A canister may have
  a price per litre in the device's currency, a new setting; a completed
  plant's record gives each canister's cost and the sum, or "at least"
  where a run's amount is not known, and nothing where a price is
  missing.

### Changed

- The version on `main` is `0.1.0-dev` again after the release
  (docs/RELEASE.md, step 4).

### Fixed

- In the settings, a late answer about the push channels no longer
  overwrites what is being typed, or what has just been saved.
- The macOS package is built on macOS 26, because GitHub no longer runs
  macOS 14. The package itself still needs only macOS 14.

## [0.1.0-proto.6] – 2026-11-03

### Added

- The largest pH− dose grows in a large tank (SD-151). A dose that
  lowered pH by less than can be measured lets the next be twice as large,
  never beyond one round of its pump, its daily amount or half its
  canister, as long as all pH− without a measurable fall stays within
  what one dose may do; then a grown dose locks pH−.
  The robot can now hold pH in tanks of several cubic metres; the tank
  page shows the grown size.
- Large tanks (SD-150). The status shows a preparation under way: where
  EC began, its rounds, how far it came and when it should be done,
  estimated from the robot's own rounds and caps. The tank page estimates
  a fresh fill and offers "mixed by hand, Doseph holds the values": the
  robot then corrects EC only near its target and otherwise asks to mix
  by hand.
- The function key (SD-149). A short press opens a 5-minute window. In it
  the code on the device's label sets the first password over the
  device's setup network, and, once the owner allows it in the app, pairs
  the device as the second one of a coupling. Pairing now sends a proof
  of the code, never the code. Its use, its end or a restart close the
  window; wrong codes are logged. The status light shows the window, a
  Stop, an alarm or a warning. In the simulator, the panel and the
  console's `key` press it, and an interactive run has a label code.

- Precipitation possible, and cleaning the trough (SD-148). A round that
  raises EC by less than half per ml of what its recipe did before says
  that precipitation or deposits are possible, as a note. The maintenance
  plan has "Clean the trough and the return line", every 30 days, or with
  an acid rinse every 14 days where the board description says so.

- Dosing through the trough (SD-147). Before another channel of a round
  the trough and the return path run clear for a few passes of their
  water, while water flows; a dose's partial runs wait one pass.
  Silicate is a canister's role of its own: it goes first in a recipe,
  with a warning that it is best added by hand, and the recipe editor
  says the part after it must hold no calcium. The canister editor says
  to use only diluted phosphoric acid as pH−.

- The flow signal (SD-146). A flow meter's pulses alone are no longer flow:
  where the device measures the feed pump's current, the pump must also
  draw the current of moving water. Nothing counts as flow, and nothing
  doses, within the pump's start window. New faults of the device's
  protection: flow signals that disagree and a failed sensor supply latch
  until released; an overvoltage held by the supply says to unplug it; an
  open leak or moisture input names the input. The simulator can let air
  turn the flow sensor.

- Checks of a pump's rate in use (SD-145). A canister level you read and
  enter is compared with what the doses counted since the last reading.
  Where the two differ by more than 5 %, a rate that fits is proposed
  under Channels to take or keep. Each channel also learns its drops per
  ml after a calibration. A change beyond 20 % says to calibrate the pump
  and makes its calibration due. The simulator can wear a pump's tube.

- A pump head of the same size fitted again asks whether it is new; the
  channel doses nothing until the answer under Status. A new head needs a
  calibration, the same one keeps its rate. A pump's calibration is now
  due together with the pH probe's in the maintenance plan (SD-144).

- A pump calibration by the user (SD-143), guided under Channels ›
  Calibrate.
  - The line goes back into its canister first.
  - Water from a measuring cylinder or a glass on a scale primes the
    line, and two measuring runs give the rate, a third where they
    disagree. A cylinder's reading is corrected for the intake in it.
  - Readings far from the head's rate are refused with their likely
    cause.
  - At the end the line fills from the canister again: what falls after
    its first drop is the first dose.
  - Cut short with the intake perhaps in the water, the channel stays
    locked until released.
  - The channel's light points to it meanwhile.
  - In the simulator panel, "Pump calibration" moves the intake and shows
    what the cylinder and the scale read.

- The firmware platform's rules in the core and the twin (SD-142).
  - Each slot's pump turns as the board description says; the twin mounts
    two slots the other way.
  - The tries without flow are kept across a restart.
  - The return pump keeps running on high level so the chamber drains; a
    Stop holds it off until Resume, and so does a latched fault that
    names it.
  - The history and the event log are written whole only between dosing
    runs.
  - A Stop pressed before a factory reset holds after it.
  - The hint for a lost connection names a wrong power supply.

- What the device's own protection reports (SD-141).
  - A failed self-test, a board description that is not valid, a tripped
    power limit and repeated safety restarts hold every pump until a
    start that clears them, with a critical alarm that names the part and
    what to do.
  - A supply out of range, a current limit, a pump's protection, a stop
    button whose channels disagree, an output that does not switch off, an
    open leak sensor and moisture latch until a person releases them once
    the device no longer reports them.
  - A hot board and a restart by the safety supervisor are warnings.
  - Where the device does not test its protection itself, every start
    asks for a check by hand under Status before anything doses into the
    tank.
  - In the simulator panel, "Report of the device's protection" sets one.

- The advice to drain when the water plan's EC target falls by more than
  0.2 mS/cm (RAT-065, SD-140).
  - Another nutrient means draining.
  - Where watering counted what the tank gave, the note works out whether
    the rest topped up with fresh water ends below the target, so no drain
    is needed.
  - It goes once a check measures the tank within the new target.

- An access reset and a factory reset (SD-139).
  - **Access reset:** asked for at the device only. It removes the
    password, the sessions, the access tokens and the coupling, and MQTT
    takes no more commands. Dosing and the settings stay, and the next
    password is a first one again.
  - **Factory reset:** at the device, or by the owner in Settings ›
    Reset with the password. It switches everything off, removes every
    file and starts the device as new, with a new device ID.
  - In the simulator, the console ("reset access", "reset factory") and
    the panel stand for the device.

### Changed

- The guided probe calibration says that the probe stays plugged in, to let
  it drip off over the measuring chamber before moving it so nothing gets
  onto its connector, to stand the sachet on a flat surface or in a glass,
  and at the end to put the probe back into the chamber.

- The version on `main` is `0.1.0-dev` again after the release
  (`docs/RELEASE.md`, step 4). The owner pushes a release's tag, since a
  Claude session may push only its own branches (step 3).

### Removed

- The calibration into a cup (`POST channels/{n}/calibrate`,
  `POST channels/result`). The pump calibration by the user replaces it
  (SD-143).

### Fixed

- A pump calibration's water run cut by a restart was read back from the
  dosing journal as a nutrient dose (SD-143).

## [0.1.0-proto.5] – 2026-10-30

### Changed

- Prototypes say that they do not comply with the Cyber Resilience Act
  and are made available for testing only (PD-485): in the README, the
  release notes, the package's `README.txt` and the web app's "For
  testing only" banner.
- The texts on where canisters stand say "below the device", as the rule
  is: the siphon alarm's help ("for example on the floor"), the note
  before a pump head is changed, and the placement step of
  commissioning.
- The device's pump lies in the tank (SD-127, from PD-476 and PD-477). It
  is now called the feed pump, and the device profile says where it sits.
  - In the tank it has no priming.
  - No flow for 6 s, at its start or later, switches it off before the
    hardware's own cut.
  - The second try in a row without flow locks it, since each try can
    spill water.
  - When the hardware cuts it for no flow, the check says so and counts a
    try.
  - Maintenance cleans the pump and its inlet screen instead of a suction
    filter.
  - The simulator's flow faults add "hose off".

### Added

- A plant's record at its end (RAT-064, SD-138). The device counts what
  goes into the tank: the ml per canister and the litres watered.
  Completing a plant freezes its record:
  - its days and each phase's, and the harvest;
  - the tank's amounts while it ran, and the plants that shared the tank.

  Amounts not counted or lost show as not known, never 0. The yield is
  entered by hand, also after the end. The Plants page shows both with
  each completed plant.
- A new plant recipe starts from a proposal: growth at 18 h of light until
  confirmed, then 56 days of flowering at 12 h (SD-138). A phase whose EC
  target lies below the EC floor of pH dosing is said in the editor
  (RAT-046).
- A design for the account (`docs/ACCOUNT.md`, step 10 of #10). It keeps
  the device the authority, connects it outbound through a relay that
  does not end TLS, and keeps minimal data. Remote access is off by
  default, signs in with passkeys and gets at most the account role. It
  names the ways to push through the account, who must be trusted, and
  what drives the running costs. Nothing is built yet; the scope is a
  product question.
- A running plant's own phases (SD-137): on the Plants page, "Phases"
  edits the current phase and those after it for that plant alone; the
  phases already past stay, and its plant recipe stays a template.
- The decisions for climate (SD-136): per room an exhaust fan, a
  circulation fan, a heater with its own thermostat, a humidifier, a
  dehumidifier and a CO2 valve on Shelly outputs; a plant's phase sets
  temperature, humidity (or VPD) and CO2; day and night follow a light
  circuit; light is dimmed, then switched off when the room gets too
  hot; STOP leaves the fans on and switches the rest off. Built in
  step 9.6.
- The decisions for light (SD-135): any number of light circuits on
  Shelly outputs, switched or dimmed over 0–10 V, with sunrise and sunset
  per circuit; a plant's phase sets the hours of light and the
  brightness; after a restart light goes on by its plan, and STOP, a hold
  and maintenance leave it as the plan says. Built in step 9.5.
- The page Light (SD-135), step 9.5b.
  - Each light circuit with its state (or that it has no output, or one
    that cannot switch), its plan and next change on the device's clock, a dimmer's brightness as read back, and the plant it
    follows. A light switched on by hand in the dark period is shown with
    a warning.
  - Switch a light on or off until the plan's next change, or back to the
    plan.
  - Add a circuit as a switch or a 0–10 V dimmer, with its start, hours
    of light, brightness, the driver's threshold, sunrise and sunset, and
    a plant to follow; then assign its Shelly output.
  - A phase's hours of light and brightness are set on the Plants page.
- The page Climate (SD-136), step 9.6c.
  - Each room with its day, its air against its targets (temperature,
    humidity or VPD, CO2), its devices and the plant it follows. Heat
    protection, CO2 above 2,000 ppm, a locked CO2 valve (with a button to
    release it) and sensors without a value are said.
  - Add a room with its light circuits or a day of its own, its targets,
    heat limit, heater power and a plant to follow; then assign its
    devices and sensors.
  - A phase's climate targets are set on the Plants page; the light page
    shows heat protection per circuit. The STOP dialog names what goes
    off and what keeps running.
- Heat protection for light (SD-136), step 9.6b. Above a room's heat
  limit its dimmers go down a step every 2 minutes, never below the lamp
  driver's threshold; 2 °C above it all its lights go off, also one
  switched on by hand; 1 °C below it light follows its plan again. It is
  an alarm, and CO2 above 2,000 ppm is a critical one.
- Climate, the robot's side (SD-136), step 9.6; the page follows.
  - Up to 8 rooms, each with an exhaust fan, a circulation fan, a heater
    with its own thermostat, a humidifier, a dehumidifier and a CO2 valve
    on Shelly outputs, and air temperature, humidity and CO2 from a
    Shelly, ESPHome or MQTT. A room's day is its first light circuit's.
  - Targets for temperature by day and by night, humidity (or a VPD in
    its place) and CO2 by day; a plant's phase sets them where it has
    them. The VPD is shown.
  - Each device switches around its target, at most once a minute. A
    missing value switches nothing on, and the exhaust fan runs then.
    Humidifier and dehumidifier never run together, and the dehumidifier
    rests 5 minutes after it went off. The heater's plug gets a power
    limit.
  - CO2 only by day, while the exhaust fan is off, on a fresh value, in
    pulses of a minute; above 2,000 ppm the valve closes with an alarm,
    and it stays closed in maintenance. Ten pulses without CO2 rising lock
    the valve until a person releases it.
  - The fans keep running through STOP, a hold and a restart; STOP
    switches the heater, the humidifier, the dehumidifier and CO2 off.
  - The simulator has a grow room with its devices and sensors.
- Light, the robot's side (SD-135), step 9.5.
  - Any number of light circuits, each a Shelly switch or a Shelly
    dimmer on a 0–10 V line. A circuit's day begins at its own time and
    lasts its hours of light; a dimmer rises over its sunrise and falls
    over its sunset, 15 minutes each unless set, never below the lamp
    driver's threshold, and 0 % switches it off.
  - A circuit may follow a plant, whose phase sets the hours of light and
    the brightness (set per phase).
  - Light follows its plan through a restart, STOP, a hold and
    maintenance; a person may switch it on or off until the plan's next
    change. A switch by hand is not resumed after a restart.
  - A light whose Shelly settings do not hold is switched off. A circuit
    bound to the wrong kind of Shelly output (a dimmer as a switch, or
    the reverse) says so and switches nothing.
  - The simulator has a Shelly dimmer.
- Network devices (SD-132), the first part of step 9.
  - Shelly devices of the second generation and later, and ESPHome
    devices, are added by their address under Settings. Each shows
    whether it is reachable, and why not.
  - Roles bind to them: the refill valve and the circulation pump to a
    Shelly output, and the float switch "tank full" to a Shelly input, an
    ESPHome entity or an MQTT topic.
  - Before a Shelly output may switch, the robot writes "off after power
    loss", "never on by itself" and, for the refill valve, a 28-minute
    auto-off into it, and reads them back. It checks them again before
    every switch-on and refuses where they do not hold.
  - A Shelly is known by its own ID: another device answering at its
    address is not used, nor one device added a second time by another
    address.
  - The outputs switch only through the gateway. A Stop or a restart
    switches them off; an output that is let go is switched off until
    its device answers, with an alarm after a minute.
  - A role whose device does not answer, or whose value is stale or
    unreadable, has no value and shows as a problem in the watchdog.
  - Device passwords live apart, never in a backup.
  - The simulator has twins of a Shelly relay, a Shelly plug, a
    first-generation Shelly and an ESPHome device.
- The refill valve with a float switch (SD-132, PD-460), the second part
  of step 9.
  - A fill opens when the robot raises "top up water", once each time,
    or with "Fill now" under Settings › Network devices. It closes when
    the float switch says full.
  - No fill opens during Stop, maintenance or a hold, before the
    placement is confirmed, or without a float that says "not full".
  - While it fills, the robot doses nothing; afterwards the check mixes
    the water in first.
  - A fill that does not end full within the longest fill (15 min by
    default, at most 25), or whose float loses its value, locks the
    refill until a person releases it. This lock may be set to report
    only.
  - The gateway keeps the valve closed while the float does not say "not
    full", and past the longest fill, whatever wants it open. A float
    switch over MQTT needs an availability topic.
  - A restart reports a cut fill and does not resume it.
  - The simulator has a relay at the tank's inlet with a float switch.
- A watering circuit with a time window can follow a plant (SD-134): the
  plant's current phase sets shots a day and the length of a shot, where
  the phase has them. Both are set per phase in a plant recipe on the
  Plants page and reach plants started from it afterwards; the circuit's
  card names the plant and its phase.
- The page "Watering" (SD-134).
  - It shows the tank's water for watering: whether it is fit, what is
    left to water, the litres watered since the last fill and the reserve,
    which is set at the end of the page.
  - Each circuit shows its state, schedule, next shot, output, today's run
    time and its last shot. Circuits are added, changed, paused and
    deleted there, and given a Shelly output; a change keeps a pause.
  - The next shot shows on the device's clock, as the schedule counts it,
    also where the browser is in another time zone.
  - "Water now" waters one shot by hand. Where only the water stands in
    the way, "Water anyway" asks first and names why.
  - A shot cut by a restart shows as the last shot, and an override says
    what was wrong with the water, not only that it was being mixed in.
  - The STOP dialog names the valves and watering circuits too; German
    says "Netzwerkgeräte" and "Durchfluss".
- Watering from the tank (SD-134), the fourth part of step 9: the robot's
  side, through the API.
  - Any number of circuits, each a pump or valve on a Shelly output, one
    at a time. A schedule of shots in a daily window, fixed times, an
    interval, or by hand only; a schedule can be paused.
  - Water is judged by the check's last measurement: below pH 4.0 or
    above 8.5, EC more than 1.0 above its target or above 5.0, no recent
    reading or a calibration stop watering. A shot waits until a dose or
    fill is mixed in, and a dose stops it. pH not corrected only warns.
  - A person can water anyway, one shot by hand, which is logged as a
    warning.
  - The tank keeps a reserve (20 % by default): the robot counts the
    litres given from a new tank or the float "full", or reads a float
    "tank empty" or a level probe, new roles. At the reserve it says
    water is low, which a refill valve answers with a fill.
  - Schedules go by the clock's minutes: a clock set back gives no shot
    twice, and a clock set after a start, or one that leaps far, makes
    nothing up. A shot that waits an hour lapses.
  - The device's own auto-off is 1.11 × each circuit's longest shot.
    Stop, maintenance and a hold stop watering; a restart reports a cut
    shot, counts it as run until the device's auto-off and does not
    repeat it.
  - The simulator has two watering pumps, and an ESPHome device whose
    level and float follow the tank.
- The circulation pump (SD-132, PD-421), the third part of step 9.
  - A pump in the tank on a Shelly output. By default it runs during each
    dose and its mixing wait, and during a fill, and is off while the
    check measures; set to "Always" under Settings › Network devices, it
    runs all the time.
  - It is off during Stop, maintenance and a hold, and after a restart
    until the robot has checked it and switched it on again.
  - The mixing wait stays as long: stable readings decide.
  - In the simulator, the plug's twin drives a circulation pump that
    mixes the tank.
- A lock a person releases can be set to report only, for operations that
  watch their tanks in their own way (SD-133).
  - It covers no flow and dry run, the tank volume, EC or pH without
    effect, an outlet without drops, drops without a pump and the return
    pump. Leak, high level and the cable check always lock.
  - The alarm comes once, as before, and the robot goes on. Status shows
    the report until someone marks it seen.
  - Only the app sets it, not an account token or MQTT. Each change is an
    event, also one a backup brings. The watchdog notes which locks only
    report, without raising a problem.
  - Flow before a dose, one channel at a time, the run time and the daily
    amount always hold.
- Two devices on one tank can be coupled (SD-131, PD-457).
  - The second device shows a pairing code, valid for 10 minutes. The
    owner enters it with that device's address on the leading device.
  - Each device then holds a token for the other. Either side ends the
    coupling.
  - The peer and its token are never in a backup.
  - The leader calls the second device every 2 s. That device's feed pump
    runs while the leader's does, and it doses only on the leader's
    request, through its own gateway.
  - After 10 s without a call it stops the run and takes no new one.
  - On the leader, a canister may stand at a channel of the second device.
    The leader plans with that device's calibrations, sends it each run,
    and books the result. Never more than one channel runs across both.
  - The watchdog shows the link. Readings of the two devices that differ
    by more than 0.3 pH or 0.2 mS/cm for 10 minutes raise a warning.
- Access tokens with three roles (SD-129), for the app, the account and a
  coupled device. They are made in the settings with a name and a role,
  shown once, kept as a hash and revoked one by one.
  - An app token may do everything the owner may, except change the
    password and manage tokens.
  - An account token may read, stop, acknowledge alarms, and change
    recipes, the recipe in force and plants.
  - A peer token may read.
  - A call outside the role is refused with 403. Creating and revoking a
    token are events. Tokens survive a password change.
- An OpenAPI file of the API, `docs/openapi.json` (SD-129). It covers
  every route and the roles that may call it, and tests keep both in
  step with the device.
- Commissioning (SD-129): the steps of #10 on a page of their own, kept
  by the robot so they resume after a restart.
  - The robot ticks off what it sees: password, flow, probes, channels,
    lines filled, and tank and recipe.
  - The user confirms the placement and the test run, and may skip push.
  - Until the placement is confirmed, nothing runs towards the tank
    (SD-118), and the status says so. A backup never brings a
    confirmation.
  - Until all are done, every page shows the next step. The demo counts
    as set up.
- MQTT with Home Assistant discovery (SD-130, PD-461), off by default.
  - It sends pH, EC, temperature, flow, Stop, the cycle, the recipe in
    force with its targets, alarms and canister levels, and Home
    Assistant finds the device by itself.
  - Over TLS with a user it also takes commands: Stop, the recipe in
    force and its EC and pH targets. These are calls of the account
    role, with the same checks as from the app.
  - The settings and their password live apart from the configuration.
  - The simulator connects to a broker in the home network over plain
    TCP. It sends values and takes no commands, since it has no TLS
    (`docs/SIMULATOR.md`).
- The device has a random ID of its own (SD-129). It is shown in `/info`,
  in the diagnostics and on the settings page, and never in a backup.

- The cultivation system per tank: hydro, coco, rock wool or soil
  (SD-128). It sets the pH range a new phase is offered when its recipe has
  none, and which templates come first; control never reads it.
- A plants page (SD-128). It shows which plant sets the water, each plant
  with its day, phase and what is due (next phase, harvest, complete, set
  the water), a start dialog, and an editor for plant recipes. A calendar
  lists the next 8 weeks: phase changes, planned ends and the maintenance
  dates (`GET /api/v1/calendar`). The status and recipe pages name the
  plant and phase that set the water.
- Plants and their phases set the water (SD-128, #10 step 6).
  - A plant recipe holds phases, each with a name, its days, whether it
    moves on by itself or once confirmed, and a recipe with its own EC
    target and pH range where they differ.
  - A plant started from it copies the phases.
  - The leading plant's phase sets the recipe in force; without a running
    plant the recipe chosen by hand applies.
  - Phases move on at the local midnight after their days. One waiting
    for confirmation, and the last one until the harvest is recorded,
    remind daily in the morning report.
  - Harvest and completing are the user's.
  - API: `GET` and `POST /api/v1/plants`, `PUT` and `DELETE
    /api/v1/plants/<id>`, `POST /api/v1/plants/<id>/next|harvest|complete|lead`,
    `PUT /api/v1/plant-recipes`, `DELETE /api/v1/plant-recipes/<id>`.

- pH and EC are compared with the feed pump running and standing at the
  end of each check (SD-127, from PD-476). A damaged cable in the water
  can shift them. A difference beyond 0.1 pH or 0.05 mS/cm is checked
  once more at once. Confirmed, it locks the pump and dosing with a
  critical alarm, "check the pump and its cable", until it is released.
  The simulator panel has a damaged cable as a fault.
- A dry run of the feed pump is seen in its current (SD-127, RAT-049).
  The device learns the current while the pump moves water. Once the pump
  has moved water in a check, less than 60 % of it for 2 s switches the
  pump off at once, as a try without flow. The water page shows the
  current and its usual value.
- The history keeps five years at one hour (SD-126, #10 step 5): a
  fourth level with min, mean and max per hour after 10 s for a day,
  1 min for a week and 15 min for a year. The history page offers 1 and 5
  years; the CSV export reaches as far. A saved history from before is
  read, and its hourly level is worked out from the last year's 15-min
  values.
- Maintenance dates (SD-125, #10 step 5). Each item comes from what the
  device has, with an interval that can be set from 7 to 730 days:
  - calibrate the pH probe (30 days) and the EC probe (90);
  - calibrate each channel (90);
  - clean the measuring chamber, the feed pump and its inlet screen (30);
  - check the pump heads (180);
  - replace the pH probe (365).

  What falls due within a week goes onto one date. On that date it comes
  as a note in the morning report and stands on the tank page until it is
  done. A calibration resets its item by itself; everything else has
  "Done". API: `GET` and `PUT /api/v1/service`,
  `POST /api/v1/service/<id>/done`.
- Push without an account (SD-124, #10 step 5): alarms and the morning
  report go out through ntfy, Telegram or e-mail.
  - The channels are set up in the settings, each with "On" and a test
    message, and with how it fared last. A channel that stops getting
    through is logged once.
  - Tokens and passwords stay in a file of their own: they are not in the
    backup, the diagnostics or `GET /config`, and are never shown again.
    No field may hold a line break.
  - Pushes come in the device's language: the core now has the web app's
    German texts, copied by `tools/gen_msg_de.mjs` and checked against them.
  - The simulator sends through the computer's curl, with the secret in a
    private config file that is deleted after the run.
  - API: `GET` and `PUT /api/v1/push`, `POST /api/v1/push/test`.
- Alarms with three levels, quiet hours and a morning report (SD-123,
  RAT-022, #10 step 5): every watchdog problem becomes an alarm, a latch
  at once and anything else once it has stood 5 min; a target out of
  range only while the check holds or waits.
  - Critical alarms (leak, high level, a canister dripping on its own,
    dry run, return pump held off, pH out of range) are pushed at once,
    at night too, and repeated after 5, 15 and 60 min.
  - Warnings are pushed once by day; at night they wait for the morning
    report when the quiet hours (22:00–07:00, set in the app) end.
  - Notes come only in the morning report.
  - Acknowledging pauses the reminders for 12 h at most; the alarm stays.
  - The status page lists the alarms with their level and "Acknowledge";
    the settings set the quiet hours and list what was notified.
  - API: `state.alarms`, `POST /api/v1/alarms/<id>/ack` (or
    `/alarms/ack` for all), `GET /api/v1/notifications`,
    `PUT /api/v1/notify`. Delivery through ntfy, Telegram or e-mail
    follows.
- Local time in the device's own time zone (#10, step 5): the core works
  out the offset from UTC from the rules of the IANA time zone database,
  embedded as a table (`core/src/tzdb.inc`, made by `tools/gen_tzdb.mjs`),
  the same in the simulator and later on the device. Quiet hours, the
  morning report and maintenance dates build on it.
- Step 4's acceptance in the twin (#10, step 4.9): from tap water to the
  demo recipe and held there for 12 h at 50 and 100 L (Home example) and
  100 L (Pro example): pH within ± 0.2, EC within ± 0.1, an overshoot of
  at most 0.2 pH, and every dose seen by its drop sensor. 5 L waits for
  the product question on the smallest tank (#48).
- A water path page (#10, step 4.8): how the device proves flow (flow
  meter or the outlet's level sensor), whether the suction pump runs and
  the flow is proven, the measured flow and the turnover; the measuring
  chamber with its readings, the outlet, the high level and the probe
  calibration (moved here from the channels page); the return by gravity
  or pump, and the hardware release with its reason. The dry-run and
  return locks show here with a pointer to Status. The channels page
  shows each channel's drop sensor (last drop, or none fitted) and
  whether it pulls back after a dose.
- Large tanks wait for their learned settling (SD-112): above 150 L the
  flow through the device is only a sample stream and the customer's pump
  mixes, so the robot's own wait is not a turnover but the settling time
  it learns from its doses. A clean dose's settling time is read from the
  history: from the end of its dosing until the readings stay within the
  stability band of their final value. The wait is 1.5 × the longest of
  the last three, 5 to 600 minutes, and 60 minutes until one is learned;
  the user may still lengthen it. The tank page says which applies.
- "Top up water" (SD-115): when EC is above its band at a check and
  nothing was dosed since a check found it within, water is missing. The
  robot raises "top up water" once, as an event, a watchdog item and a
  note of the check; nutrients wait anyway (RAT-012), pH is still
  corrected. It goes when EC is back within the band. pH− counts as a
  dose here, since it adds a little EC; a new tank or another recipe or
  target starts afresh. A refill valve comes back only with a float
  switch.
- A daily amount per channel that cannot be switched off (SD-113): a
  channel's run time into the tank, doses and line fills, per rolling
  24 hours stays within its head's value from the device's profile and
  never passes 60 minutes in code. A run that would pass it is refused
  with the reason, and the check waits for it instead of trying. A user
  may set ml per day per canister below it. The count survives a restart.
  The channels page shows each channel's run time in the last 24 hours
  against its cap; the example profiles give 40 min (S) and 20 min (M),
  assumptions.
- A return pump that runs a minute without a pause is dry or blocked
  (SD-109): the robot holds it off, latches it with an alarm and holds
  every pump until a person releases it; a restart holds it off again.
  The robot sees whether the return pump runs, not the chamber's level;
  working, it empties the chamber in seconds. The hardware interface can
  hold the return pump off (`allowReturnPump`), and the architecture
  check now names the suction pump's and the return pump's switches
  among those only the gateway may call (R1).
- The suction pump is the device's own (SD-109): it runs for a check and
  is off while the robot holds or waits. Flow is proven by the device's
  method: an outlet level sensor while it reports water and the pump
  runs, or a flow meter at 0.5 L/min, each for 10 s. Without flow within
  2 minutes the pump goes off and the check tries again in 5 minutes;
  after the third try in a row a dry-run lock holds it until it is
  released under Status. A probe or channel calibration, or a line fill,
  stops the check and the suction pump first, and the check starts anew
  once it ends.
- Filling a line drips into the tank (SD-111): where the outlet has a
  drop sensor, the pump runs in runs of at most 60 s until the first
  drops fall, at most 5 minutes in all, with the outlet on the device.
  The fill is written to the dosing journal before it starts, booked
  from the canister, logged with the doses, and the next check mixes it
  in first; a restart reports it like a cut dose. Without drops after
  5 minutes it ends with the reason. A channel without a drop sensor
  still primes into a cup for the time given. The simulator empties a
  line (`lineEmpty`; a line holds 6 ml, an assumption).
- After a dose the line is pulled back (SD-111): where the pump can run
  backwards, it pulls about 0.2 ml back (at most 1 s), so nothing dries
  at the tip. The channel's next run first fills the line the same time
  forwards, not booked, so the dose stays the planned amount; how long
  each line is pulled back survives a restart. In the twin, a
  calibration into a cup fills a pulled-back line first, too.
- The drop sensor confirms each run into the tank (SD-111): when no drop
  falls within the wait (four drops' time at the calibrated flow, at
  least 5 s), the run is cut at once and the channel locked with an
  alarm naming the likely causes; drops while a pump stands lock its
  channel too, as a canister above the device siphons, and the check
  mixes first. A locked channel doses nothing until it is released under
  Status; the check waits for it with the reason, and the channels page
  marks it. With drop sensors an empty canister is caught at its first
  run; two rounds without effect (RAT-055) still lock nutrients whose
  canister drips but does not work.
- Channels know their pump head (SD-108): a calibration belongs to the
  head it was measured with. When the device reports another head, or
  none, the calibration is void with an event, and the channel doses
  nothing until it is calibrated again; a channel without a head runs
  nothing. There is one pH− canister at most. The channels page shows
  each channel's head and, before a head is changed, that the canisters
  must stand no higher than the device. The simulator changes or takes
  off a head (`channelHead`), and a larger head moves more.
- The robot reacts to the hardware release (SD-110): a leak or high level
  in the measuring chamber switches everything off, raises an alarm and
  latches; the lock can be released in the app only once the device no
  longer reports its cause, and a restart never releases it. The stop
  button on the device is the Stop of the app. While the release holds,
  every run and the suction pump are refused with the reason, the check
  waits with it, and the watchdog lists it.
- The simulator panel switches the water path's faults (#10, step 3.5):
  a dry suction line, a blocked return or a failed return pump, a leak,
  the stop button, and per channel a blocked outlet or a siphoning
  canister. It shows whether the suction pump primes, the chamber's
  water, the outlet, the return, the hardware release with its reason,
  and each channel's drops.
- Scenario tests of the new water path (#10, step 3.4): the core against
  the twin through the API, for priming, no flow, doses and their drops,
  a blocked outlet, high level and the return pump
  (`tests/core/test_scenarios.cpp`, harness in `tests/core/harness.hpp`).
- The twin's outlets have drop sensors (SD-111): each channel counts its
  drops; a blocked outlet or an empty canister gives none while the pump
  runs; a canister above the device siphons and drips without a running
  pump; a pump that can runs backwards to pull its line back, and the
  next run fills the line before it drips. The hardware interface
  reports each channel's drops and whether its pump can run backwards;
  the state shows the drops per channel.
- The twin has the new water path (SD-109, SD-110): the suction pump
  primes before water flows; the measuring chamber keeps its water at
  the weir; the water returns by gravity or by a return pump; a blocked
  return or a failed return pump fills the chamber to high level, and
  a leak, high level or the stop button switch the hardware release off,
  which stops every pump below the robot. The state reports the release
  and the water path as `hardware`. A device without a flow meter
  reports the flow from the low end of its suction pump's delivery. New
  simulator actions: `returnFault`, `leak`, `stopButton`, and
  `flowFault` `dry`.
- The device reports what it has (SD-108): line, variant, its channels
  with pump type, head and drop sensor, the flow method, the return and
  the network, in `GET /api/v1/info` as `profile` and in the diagnostics
  package. The simulator has the example profiles `home` and `pro`
  (`--profile`); their numbers are assumptions.
- The mixing robot: one check as a state machine – pump on, prove flow,
  flush, measure until stable, EC before pH, dose in partial doses, mix in
  with flow, measure again and learn, hold; no dose without proven flow; a
  small test dose that checks the volume of a new tank (SD-105).
- The dosing journal: a dose is on record before its pump starts, and one
  cut by a restart is reported and mixed before the next measurement
  (SD-106).
- EC compensated to 25 °C; without a water temperature EC is no value for
  control (RAT-089).
- Web app: status, recipe with how long it applies, tank with volume, flow,
  turnover time and mixing waits, history of pH, EC, temperature and flow,
  calibration of the dosing pumps and probes, settings, and the Stop on
  every page.
- Simulator with a twin of tank, measuring chamber, flow, pumps and probes.
- History as CSV, from the history page or `GET /api/v1/export.csv`
  (`series`, `from`, `to`, `lang`; a week of all four curves by
  default): a row per time in UTC; in German with semicolons and a
  decimal comma, in English with commas and a decimal point; a gap stays
  an empty field (RAT-016).
- Maintenance mode on the tank page, for 30, 60 or 120 minutes (at most
  240 through `POST /api/v1/maintenance`): while someone works at tank or
  device the robot doses nothing, the pump is off, jumps of the probes
  count as the work and the targets are not judged; locks stay, and a
  restart ends it (RAT-042).
- Downloads of the simulator with the web app built in, for Linux, macOS
  and Windows: started without arguments it takes the next free port
  from 8080 and opens the browser. A tag on `main` releases them with
  checksums and a provenance attestation (`docs/RELEASE.md`).
- "Why it doses – or not" on the status page: a checklist of what
  nutrients and pH− each need now – recipe and tank volume, flow at the
  last check, readings, canisters on calibrated pumps, locks, the EC gate
  and the rest after a nutrient dose – each ticked or not, with the
  reason (RAT-037). The API has it as
  `cycle.checks`.
- "Report a problem" in the settings: the robot packs a diagnostics
  package – settings, recipes, calibrations, readings, states and the
  events of the last three days, with a report ID – that can be looked
  at and downloaded, and opens the bug form on GitHub filled in with the
  version, the report ID and what happened. Never in it: the password
  file's values, sessions, addresses, Wi-Fi details
  (`GET /api/v1/diagnostics`). The bug form asks for the report ID.
- `docs/INVARIANTS.md`: the domain rules by module (cycle, dose
  planning, gateway and canisters, sensor truth, restart, watchdog,
  history, simulator) and the code rules, with where they are kept.
  `tools/rationale.test.mjs` checks that every rule in force is placed
  there once with a fitting status, and that the files and tests the
  register names exist. RAT-043, RAT-046 and RAT-053 got tests of their
  own.
- A pair with a part missing is caught up first (SD-114, SD-120): when a
  nutrient round stops part way – a failed run, a Stop, a restart – the
  next nutrient round doses only what the pair misses, so the parts keep
  their ratio (RAT-054), mixes it in and measures, and learns nothing
  from it (RAT-057). A new tank, another recipe or "Don't catch up" on
  the status page drops it with a note; a missing part that cannot be
  dosed holds the other parts of its pair. The state has `catchUp`.
- The canister level, counted from use (SD-119): a size and the level
  now per canister, a "Refilled" button and "Enter level" on the pumps
  page. Every run of a canister's pump takes from it, doses and line
  fills from the run time, a calibration from the cup; an unknown level
  stays unknown and a count below zero is kept and reported. The
  watchdog warns below 150 ml of a nutrient or 20 ml of pH− (RAT-071);
  a dose the count cannot cover waits for a refill. The API:
  `capacityMl` and `stockMl` on `POST /api/v1/canisters`,
  `POST /api/v1/canisters/<id>/stock` (`{"ml": n}` or `{"full": true}`),
  and `stock` in the state. The demo starts with full canisters.
- Backup and restore in the settings: all settings as a file
  (`GET /api/v1/config/export`) and back (`POST /api/v1/config/import`).
  A file is checked like any change and its probe calibrations as if made
  now (RAT-025); a refusal lists every reason and changes nothing. A
  backup of the older schema is migrated. It never sets or clears the
  lock against a second first setup, is refused while a dose, a pump run
  or a probe calibration goes on, switches off what runs and starts the
  check again. What the robot learned stays only for the recipes and the
  pH− canister the file keeps (RAT-085); another tank volume makes the
  next dose a test dose.
- One simulator per data folder: with `--data` it holds `simulator.lock`
  in the folder while it runs, and a second start on the same folder ends
  with a message before it reads a file. A link under that name is not
  followed.

### Changed

- The reserve an EC round keeps for the pH− dose that follows (RAT-053,
  SD-121): until the pH− effect is learned it is planned at half the
  start effect, without the 0.3 mS/cm cap, and never below the EC floor
  plus its tolerance; once pH is in range, a last round tops EC up to its
  target. Before, a device's first tank of tap water ended about 0.25
  mS/cm above the EC target, which only fresh water can take back.
- A nutrient dose too small for a pump (SD-122): a test dose is made as
  large as the smallest round every part can run, in the recipe's ratio,
  within the round's cap and never past the aim; any other round under
  1 s for a part is not dosed, and the check notes it and goes on to pH.
  Before, the check waited for it without end.
- The mixing wait (SD-112, answers #1): after a dose the robot waits one
  turnover, at least 2 minutes, after nutrients and after pH− alike,
  then measures until the readings hold within their band over 60 s or
  a fifth of a turnover, at most 10 minutes. The tank's two wait fields
  become one value, "at least N min after a dose" (0 to 600), which
  lengthens the wait and never shortens it; a saved configuration keeps
  the longer of its two waits as that value. The tank page shows the
  wait in force and why.
- The circulation modes of the tank (`cycle`, `always`, `external`) are
  gone (SD-109): the device's own suction pump runs for every check. A
  setting `circulation` in a saved or imported configuration is read
  over; a circulation pump of your own comes later as a role on a smart
  plug. The water path page shows the flow and the turnover instead.
- Doseph's terms reach the API, the configuration and the app (SD-107):
  a dosing pump is a **channel** ("Channels & probes", `channel` on a
  canister, `channels` in the configuration and the state,
  `POST /api/v1/channels/…` to calibrate and prime, `channelCount` in
  the info), and the robot's own pump is the **suction pump** (the
  cycle's step `suction_on`, `suctionPump` in the state). Saved settings
  and backups of schema 2 are migrated to schema 3 when they are read;
  dosing journals written before keep their channel. Messages that named
  a pump number name the channel.
- The sensor truth calls pH, EC, temperature and flow signals, so
  "channel" names a dosing channel only (SD-107). The messages
  `truth.implausible` and `truth.jump` carry the signal as `signal`.
- Web app: `lucide-preact` 1.59.0, `vite` 8.3.4, `@playwright/test`
  1.64.1.
- `README.md` says what the prototype does and how to try it, step by
  step; `docs/CONCEPT.md` lists what is not built yet.
- Started from the software of a grow controller, without its history
  (`docs/PROVENANCE.md`); grow-only parts left behind.
- Doseph stands alone (SD-117): no references to the grow controller's
  issues, decisions, commits or repositories are left in code, tests or
  docs, and `tools/arch_check.sh` keeps it so. `docs/PROVENANCE.md` and
  the ID section of `CLAUDE.md` need nothing outside this repository.
- The repository is public, under AGPL-3.0-or-later with the additional
  permission (SD-116). New: `SUPPORT.md`, `CODE_OF_CONDUCT.md`, issue
  forms for bugs and feedback; `SECURITY.md` reports through GitHub's
  private vulnerability reporting.
- Two recipe templates name no manufacturer any more: "Three-part feed,
  vegetative wk 1–4" and "… flowering wk 1–2", with the same values
  (SD-116).
- Doseph's terms (SD-107): a bottle is now a canister, and what it holds
  is its role (nutrient or pH−); the flow cell is the measuring chamber.
  The API names them `canisters`, `canister` and `role`
  (`POST /api/v1/canisters`, `DELETE /api/v1/canisters/<id>`). A saved
  configuration of schema 1 is read and brought to schema 2.
- Every dropped rule in `docs/RATIONALE.md` keeps its substance and names
  the step of #10 that would bring it back; `docs/LATER.md` holds what
  later steps rebuild: grow phases and harvest, the setup assistant, the
  scenario harness and the dry-run latch.

### Security

- A password file the robot cannot read is kept as it is: no first
  password is offered or set over it, the sign-in page says so instead of
  showing a form, and an alarm is logged. Nobody is told to reset the
  robot, since a restart may read the file again (`GET /api/v1/info`
  has `passwordProblem`).
- Supply-chain checks in CI: `reuse lint`, with `reuse` installed only
  from hashed requirement files; the licenses of the web app's npm
  packages against an allow list; no npm package may have lost the
  provenance a lower version had (accepted cases in
  `tools/provenance-exceptions.json`); `npm audit signatures` right after
  every `npm ci`, which runs without install scripts, and a report of
  npm's reasons when it fails; every action pinned by commit SHA with its
  version (`tools/workflows.test.mjs`).
- A release carries two SBOMs (CycloneDX): the web app's runtime npm
  packages and the simulator's C++ libraries, covered by `SHA256SUMS`
  and the provenance attestation (`docs/RELEASE.md`).
