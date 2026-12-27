from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

DOMAIN = "luftwaechter"


async def test_setup_creates_house_and_room_sensors(hass, enable_custom_integrations):
    areas = ar.async_get(hass)
    ents = er.async_get(hass)
    office = areas.async_create("Office")
    for uid, dc, val in (("co2", "carbon_dioxide", "1300"), ("pm", "pm25", "5")):
        e = ents.async_get_or_create("sensor", "test", uid, original_device_class=dc)
        ents.async_update_entity(e.entity_id, area_id=office.id)
        hass.states.async_set(e.entity_id, val, {"device_class": dc})
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    house = hass.states.get("sensor.luftwachter_house")
    assert house is not None and house.state == "fair"
    assert house.attributes["rooms"][0]["name"] == "Office"
    room = hass.states.get("sensor.luftwachter_office")
    assert room is not None and room.attributes["action"] == "open"


async def test_refresh_service_and_diagnostics(hass, enable_custom_integrations):
    from custom_components.luftwaechter.diagnostics import async_get_config_entry_diagnostics

    areas = ar.async_get(hass)
    ents = er.async_get(hass)
    office = areas.async_create("Office")
    e = ents.async_get_or_create("sensor", "test", "co2", original_device_class="carbon_dioxide")
    ents.async_update_entity(e.entity_id, area_id=office.id)
    hass.states.async_set(e.entity_id, "700", {"device_class": "carbon_dioxide"})
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.services.has_service(DOMAIN, "refresh")
    hass.states.async_set(e.entity_id, "1600", {"device_class": "carbon_dioxide"})
    await hass.services.async_call(DOMAIN, "refresh", blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.luftwachter_house").state == "poor"
    diag = await async_get_config_entry_diagnostics(hass, entry)
    assert diag["rooms"][0]["values"]["co2"] == 1600 and diag["level"] == "poor"


async def _setup(hass, co2="700", options=None):
    areas = ar.async_get(hass)
    ents = er.async_get(hass)
    office = areas.async_create("Office")
    e = ents.async_get_or_create("sensor", "test", "co2", original_device_class="carbon_dioxide")
    ents.async_update_entity(e.entity_id, area_id=office.id)
    hass.states.async_set(e.entity_id, co2, {"device_class": "carbon_dioxide"})
    entry = MockConfigEntry(domain=DOMAIN, data={}, options=options or {})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry, e.entity_id


async def test_level_change_event_and_trend(hass, enable_custom_integrations):
    import time

    from pytest_homeassistant_custom_component.common import async_capture_events

    entry, eid = await _setup(hass, "700")
    coord = hass.data[DOMAIN][entry.entry_id]
    events = async_capture_events(hass, "luftwaechter_level_changed")
    key = coord.data["rooms"][0]["key"]
    coord._samples[key].append((time.time() - 900, "co2", 600))
    hass.states.async_set(eid, "1600", {"device_class": "carbon_dioxide"})
    await hass.services.async_call(DOMAIN, "refresh", blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.luftwachter_office").attributes["trend"] == "up"
    assert len(events) == 1 and events[0].data["from"] == "good" and events[0].data["to"] == "poor"
    assert events[0].data["room"] == "Office"


async def test_options_flow_validates_and_applies_limits(hass, enable_custom_integrations):
    entry, _ = await _setup(hass, "1300")
    assert hass.states.get("sensor.luftwachter_house").state == "fair"
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    bad = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"co2_good": 2000, "co2_fair": 1000, "pm_good": 20, "pm_fair": 50}
    )
    assert bad["errors"] == {"base": "limits_order"}
    ok = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"co2_good": 1500, "co2_fair": 2000, "pm_good": 20, "pm_fair": 50}
    )
    assert ok["type"] == "create_entry"
    await hass.async_block_till_done()
    assert hass.states.get("sensor.luftwachter_house").state == "good"


async def test_excluded_areas_are_hidden(hass, enable_custom_integrations):
    entry, _ = await _setup(hass, "700")
    assert hass.states.get("sensor.luftwachter_office") is not None
    area_id = hass.data[DOMAIN][entry.entry_id].data["rooms"][0]["key"]
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    res = await hass.config_entries.options.async_configure(
        flow["flow_id"],
        {"co2_good": 1000, "co2_fair": 1500, "pm_good": 20, "pm_fair": 50, "excluded_areas": [area_id]},
    )
    assert res["type"] == "create_entry"
    await hass.async_block_till_done()
    assert hass.data[DOMAIN][entry.entry_id].data["rooms"] == []


async def test_temperature_does_not_count_option(hass, enable_custom_integrations):
    entry, _ = await _setup(hass, "700")
    area_id = hass.data[DOMAIN][entry.entry_id].data["rooms"][0]["key"]
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    res = await hass.config_entries.options.async_configure(
        flow["flow_id"],
        {"co2_good": 1000, "co2_fair": 1500, "pm_good": 20, "pm_fair": 50, "temperature_ignored_areas": [area_id]},
    )
    assert res["type"] == "create_entry"
    await hass.async_block_till_done()
    room = hass.data[DOMAIN][entry.entry_id].data["rooms"][0]
    assert room["values"][2]["counts"] is False and room["level"] == "good"


async def test_attention_binary_sensor(hass, enable_custom_integrations):
    entry, eid = await _setup(hass, co2="1600")
    b = hass.states.get("binary_sensor.luftwachter_attention")
    assert b is not None and b.state == "on"
    assert b.attributes["rooms"] == ["Office"] and b.attributes["count"] == 1
    hass.states.async_set(eid, "600", {"device_class": "carbon_dioxide"})
    await hass.services.async_call(DOMAIN, "refresh", blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get("binary_sensor.luftwachter_attention").state == "off"
    house = hass.states.get("sensor.luftwachter_house")
    assert house.attributes["attention"] == 0 and house.attributes["stale_min"] == 10


async def test_sensor_problem_binary_sensor(hass, enable_custom_integrations):
    await _setup(hass, co2="900")
    b = hass.states.get("binary_sensor.luftwachter_sensor_problem")
    assert b is not None and b.state == "off" and b.attributes["count"] == 0


async def test_rooms_to_ventilate_sensor(hass, enable_custom_integrations):
    await _setup(hass, co2="900")
    s = hass.states.get("sensor.luftwachter_rooms_to_ventilate")
    assert s is not None and s.state.isdigit() and isinstance(s.attributes["rooms"], list)
    house = hass.states.get("sensor.luftwachter_house")
    assert house.attributes["silent_rooms"] == [] and "ventilate_rooms" in house.attributes


async def test_average_co2_and_mold_entities(hass, enable_custom_integrations):
    await _setup(hass, co2="900")
    s = hass.states.get("sensor.luftwachter_average_co2")
    assert s is not None and s.state == "900" and s.attributes["unit_of_measurement"] == "ppm"
    b = hass.states.get("binary_sensor.luftwachter_mold_risk")
    assert b is not None and b.state == "off" and b.attributes["count"] == 0
    assert hass.states.get("sensor.luftwachter_house").attributes["icon"] == "mdi:air-filter"


async def test_average_temperature_and_humidity_entities(hass, enable_custom_integrations):
    await _setup(hass, co2="900")
    assert hass.states.get("sensor.luftwachter_average_temperature") is not None
    assert hass.states.get("sensor.luftwachter_average_humidity") is not None
    assert "mold_rh" in hass.states.get("sensor.luftwachter_house").attributes


async def test_room_since_and_spark(hass, enable_custom_integrations):
    entry, _eid = await _setup(hass, co2="1300")
    coord = hass.data[DOMAIN][entry.entry_id]
    for _ in range(2):
        await coord.async_refresh()
    await hass.async_block_till_done()
    room = hass.states.get("sensor.luftwachter_house").attributes["rooms"][0]
    assert room["spark"] == [1300, 1300, 1300] and room["since"] == 0
    coord._since[room["key"]] = ("fair", coord.data["updated"] - 3600)
    await coord.async_refresh()
    await hass.async_block_till_done()
    assert hass.states.get("sensor.luftwachter_house").attributes["rooms"][0]["since"] == 60
    assert hass.states.get("sensor.luftwachter_office").attributes["since"] == 60


async def test_stale_minutes_option(hass, enable_custom_integrations):
    await _setup(hass, options={"stale_minutes": 30})
    assert hass.states.get("sensor.luftwachter_house").attributes["stale_min"] == 30


async def test_no_rooms_repair_issue(hass, enable_custom_integrations):
    from homeassistant.helpers import issue_registry as ir

    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    coord = hass.data[DOMAIN][entry.entry_id]
    reg = ir.async_get(hass)
    assert reg.async_get_issue(DOMAIN, "no_rooms") is None  # not right away, sensors may still be loading
    for _ in range(5):
        await coord.async_refresh()
    assert reg.async_get_issue(DOMAIN, "no_rooms") is not None
    areas = ar.async_get(hass)
    ents = er.async_get(hass)
    office = areas.async_create("Office")
    e = ents.async_get_or_create("sensor", "test", "co2", original_device_class="carbon_dioxide")
    ents.async_update_entity(e.entity_id, area_id=office.id)
    hass.states.async_set(e.entity_id, "700", {"device_class": "carbon_dioxide"})
    await coord.async_refresh()
    assert reg.async_get_issue(DOMAIN, "no_rooms") is None


async def test_good_rooms_sensor_and_diagnostics(hass, enable_custom_integrations):
    entry, _eid = await _setup(hass, co2="500")
    s = hass.states.get("sensor.luftwachter_good_rooms")
    assert s is not None and s.state == "100" and s.attributes["good"] == 1 and s.attributes["total"] == 1
    from custom_components.luftwaechter.diagnostics import async_get_config_entry_diagnostics

    diag = await async_get_config_entry_diagnostics(hass, entry)
    assert diag["good"] == 1 and diag["total"] == 1 and "stale_min" in diag and "attention" in diag


async def test_room_ventilate_binary_sensor(hass, enable_custom_integrations):
    entry, _eid = await _setup(hass, co2="1300")
    s = hass.states.get("binary_sensor.luftwachter_office_ventilate")
    assert s is not None and s.state == "on" and s.attributes["room"] == "Office"
    hass.states.async_set(_eid, "450", {"device_class": "carbon_dioxide"})
    await hass.data[DOMAIN][entry.entry_id].async_refresh()
    await hass.async_block_till_done()
    assert hass.states.get("binary_sensor.luftwachter_office_ventilate").state == "off"


async def test_worst_room_sensor(hass, enable_custom_integrations):
    await _setup(hass, co2="1900")
    s = hass.states.get("sensor.luftwachter_worst_room")
    assert s is not None and s.state == "Office" and s.attributes["level"] == "poor"


async def test_window_reminder_event_sensor_and_snooze(hass, enable_custom_integrations):
    from pytest_homeassistant_custom_component.common import async_capture_events

    opts = {"reminder_first": 0, "reminder_from": 0, "reminder_to": 0, "reminder_below": 100}
    entry, _ = await _setup(hass, "700", opts)
    areas, ents = ar.async_get(hass), er.async_get(hass)
    office = areas.async_get_area_by_name("Office")
    w = ents.async_get_or_create("binary_sensor", "test", "win", original_device_class="window")
    ents.async_update_entity(w.entity_id, area_id=office.id)
    hass.states.async_set(w.entity_id, "off", {"device_class": "window"})
    coord = hass.data[DOMAIN][entry.entry_id]
    events = async_capture_events(hass, "luftwaechter_reminder")
    await coord.async_refresh()
    await hass.async_block_till_done()
    assert events == []
    hass.states.async_set(w.entity_id, "on", {"device_class": "window"})
    await coord.async_refresh()
    await hass.async_block_till_done()
    assert len(events) == 1 and events[0].data["entity_id"] == w.entity_id and events[0].data["room"] == "Office"
    await coord.async_refresh()
    await hass.async_block_till_done()
    assert len(events) == 1  # repeat interval not over yet
    assert hass.states.get("binary_sensor.luftwachter_window_reminder").state == "on"
    await hass.services.async_call(DOMAIN, "snooze", {"entity_id": [w.entity_id], "minutes": 15}, blocking=True)
    await coord.async_refresh()
    await hass.async_block_till_done()
    sensor = [s for s in hass.states.async_all("binary_sensor") if s.entity_id.endswith("office_window_reminder")][0]
    assert sensor.state == "off" and sensor.attributes["windows"][0]["status"] == "snoozed"
    await hass.services.async_call(DOMAIN, "clear_snooze", {"entity_id": [w.entity_id]}, blocking=True)
    await coord.async_refresh()
    await hass.async_block_till_done()
    assert hass.states.get(sensor.entity_id).state == "on"


async def test_test_reminder_service_fires_a_sample_event(hass, enable_custom_integrations):
    from pytest_homeassistant_custom_component.common import async_capture_events

    await _setup(hass, "700")
    events = async_capture_events(hass, "luftwaechter_reminder")
    await hass.services.async_call(DOMAIN, "test_reminder", {}, blocking=True)
    await hass.async_block_till_done()
    assert len(events) == 1 and events[0].data["test"] is True and events[0].data["room"] == "Test room"
    await hass.services.async_call(DOMAIN, "test_reminder", {"room": "Kitchen", "message": "Hi"}, blocking=True)
    await hass.async_block_till_done()
    assert events[1].data["room"] == "Kitchen" and events[1].data["message"] == "Hi"


async def test_options_flow_rejects_equal_active_hours(hass, enable_custom_integrations):
    entry, _ = await _setup(hass, "700")
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    bad = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"co2_good": 1000, "co2_fair": 1500, "pm_good": 20, "pm_fair": 50, "reminder_from": 8, "reminder_to": 8}
    )
    assert bad["errors"] == {"base": "hours_equal"}


async def test_system_health_reports_version_and_rooms(hass, enable_custom_integrations):
    from custom_components.luftwaechter import _VERSION
    from custom_components.luftwaechter.system_health import system_info

    await _setup(hass, "700")
    info = await system_info(hass)
    assert info["version"] == _VERSION and info["rooms"] == 1 and info["last_update_ok"] is True


async def test_air_score_sensor_counts_time(hass, enable_custom_integrations):
    from custom_components.luftwaechter import coordinator as coord_mod

    entry, _eid = await _setup(hass, co2="500")
    coord = hass.data[DOMAIN][entry.entry_id]
    s = hass.states.get("sensor.luftwachter_air_score_today")
    assert s is not None and s.state == "unknown"  # nothing counted yet, no made-up number
    now = coord_mod.dt_util.utcnow().timestamp()
    coord._score_ts = now - 150
    await coord.async_refresh()
    coord._score_ts = coord_mod.dt_util.utcnow().timestamp() - 170
    await coord.async_refresh()
    coord._score_ts = coord_mod.dt_util.utcnow().timestamp() - 170
    for _ in range(4):
        await coord.async_refresh()
        coord._score_ts = coord_mod.dt_util.utcnow().timestamp() - 170
    await hass.async_block_till_done()
    s = hass.states.get("sensor.luftwachter_air_score_today")
    assert s.state == "100" and s.attributes["rooms"]["Office"]["today"] == 100
    hass.states.async_set(_eid, "2000", {"device_class": "carbon_dioxide"})
    for _ in range(6):
        coord._score_ts = coord_mod.dt_util.utcnow().timestamp() - 170
        await coord.async_refresh()
    await hass.async_block_till_done()
    assert int(hass.states.get("sensor.luftwachter_air_score_today").state) < 100


async def test_air_score_ignores_long_gaps(hass, enable_custom_integrations):
    from custom_components.luftwaechter import coordinator as coord_mod

    entry, _eid = await _setup(hass, co2="500")
    coord = hass.data[DOMAIN][entry.entry_id]
    coord._score_ts = coord_mod.dt_util.utcnow().timestamp() - 86400  # HA was off for a day
    await coord.async_refresh()
    secs = sum(sum(d.values()) for days in coord._score.values() for d in days.values())
    assert secs <= 200  # at most three scan intervals are counted


async def test_ask_ai_explains_a_room_and_keeps_the_answer(hass, enable_custom_integrations):
    import pytest
    from homeassistant.core import SupportsResponse
    from homeassistant.exceptions import HomeAssistantError

    await _setup(hass, "1300")

    async def ask(room="Office"):
        return await hass.services.async_call(DOMAIN, "ask_ai", {"room": room}, blocking=True, return_response=True)

    with pytest.raises(HomeAssistantError):
        await ask()
    asked = []

    async def fake(call):
        asked.append(call.data["instructions"])
        return {"data": {"text": "CO2 is high because the window is closed.", "tip": "Open it for five minutes."}}

    hass.services.async_register("ai_task", "generate_data", fake, supports_response=SupportsResponse.ONLY)
    assert (await ask())["tip"] == "Open it for five minutes."
    assert "CO2: 1300" in asked[0] and "Room: Office" in asked[0]
    await ask("office")
    assert len(asked) == 1
    with pytest.raises(HomeAssistantError):
        await ask("Attic")


async def test_common_language(hass, enable_custom_integrations):
    """Other guardians find a room by these attributes, see docs/FAMILY.md."""
    areas, ents = ar.async_get(hass), er.async_get(hass)
    cellar = areas.async_create("Cellar")
    for uid, dc, val in (("c", "carbon_dioxide", "600"), ("t", "temperature", "18"), ("h", "humidity", "72")):
        e = ents.async_get_or_create("sensor", "test", uid, original_device_class=dc)
        ents.async_update_entity(e.entity_id, area_id=cellar.id)
        hass.states.async_set(e.entity_id, val, {"device_class": dc})
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    says = hass.states.get("sensor.luftwachter_cellar").attributes
    assert (says["guardian"], says["room"], says["room_name"]) == ("luftwaechter", cellar.id, "Cellar")
    assert (says["humidity"], says["temperature"]) == (72, 18)


async def test_plants_in_the_room(hass, enable_custom_integrations):
    """Short airing for plants when it is cold, and humid air explained. Without the other guardians nothing changes."""
    from homeassistant.util import dt as dt_util

    entry, _ = await _setup(hass, "1300", {"outside_temp_sensor": "sensor.outside"})
    ents = er.async_get(hass)
    area = ar.async_get(hass).async_get_area_by_name("Office").id
    e = ents.async_get_or_create("sensor", "test", "hum", original_device_class="humidity")
    ents.async_update_entity(e.entity_id, area_id=area)
    hass.states.async_set(e.entity_id, "72", {"device_class": "humidity"})
    hass.states.async_set("sensor.outside", "7")

    async def room():
        await hass.data[DOMAIN][entry.entry_id].async_refresh()
        await hass.async_block_till_done()
        return hass.states.get("sensor.luftwachter_office").attributes

    before = await room()
    assert "10 minutes" in before["detail"] and "lants" not in before["detail"] and before["mold"]
    hass.states.async_set("binary_sensor.p", "off", {"guardian": "blattwaechter", "room": area, "phase": "growing"})
    now = dt_util.utcnow()
    hass.states.async_set("binary_sensor.w", "off", {"guardian": "wasserwaechter", "room": area, "last_watered": now.isoformat()})
    after = await room()
    assert "5 minutes" in after["detail"] and "7 °C outside" in after["detail"] and "watered here" in after["detail"]
    assert after["mold"] and "mold risk" in after["detail"]
    hass.states.async_set("sensor.outside", "14")
    hass.states.async_set("binary_sensor.p", "off", {"guardian": "blattwaechter", "room": area, "phase": "drying"})
    hass.states.async_set("binary_sensor.w", "off", {"guardian": "wasserwaechter", "room": area, "last_watered": "2020-01-01T00:00:00+00:00"})
    last = await room()
    assert "harvest is drying" in last["detail"] and "watered here" not in last["detail"] and "draught" not in last["detail"]


async def test_only_the_air_of_the_room_counts(hass, enable_custom_integrations):
    """Seen in a real home: the case of an electricity meter, the core of a humidifier and our own averages."""
    from homeassistant.helpers import device_registry as dr
    from homeassistant.helpers import label_registry as lr

    areas, ents, devs = ar.async_get(hass), er.async_get(hass), dr.async_get(hass)
    utility, services, bath = (areas.async_create(n) for n in ("Utility", "Services", "Bath"))
    other = MockConfigEntry(domain="test")
    other.add_to_hass(hass)

    def add(uid, dc, val, area, device=None):
        dev = devs.async_get_or_create(config_entry_id=other.entry_id, identifiers={("test", device)}) if device else None
        e = ents.async_get_or_create("sensor", "test", uid, original_device_class=dc, device_id=dev.id if dev else None, config_entry=other)
        if dev:
            devs.async_update_device(dev.id, area_id=area.id)
        else:
            ents.async_update_entity(e.entity_id, area_id=area.id)
        hass.states.async_set(e.entity_id, val, {"device_class": dc, "friendly_name": uid.replace("_", " ")})
        return e.entity_id

    add("air", "carbon_dioxide", "600", utility)
    add("motion_temperature", "temperature", "21", utility, "motion")
    meter = add("meter_temperature", "temperature", "53.4", utility, "meter")
    add("meter_power", "power", "120", utility, "meter")
    add("humidifier_core_temperature", "temperature", "38.6", utility, "humidifier")
    add("bath_co2", "carbon_dioxide", "unavailable", bath)
    add("bath_temperature", "temperature", "27", bath)

    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    own = devs.async_get_or_create(config_entry_id=entry.entry_id, identifiers={(DOMAIN, entry.entry_id)})
    devs.async_update_device(own.id, area_id=services.id)
    old = ents.async_get_or_create("sensor", DOMAIN, f"{entry.entry_id}_room_{services.id}", config_entry=entry, device_id=own.id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    coord = hass.data[DOMAIN][entry.entry_id]
    await coord.async_refresh()
    await hass.async_block_till_done()

    rooms = {r["name"]: r for r in coord.data["rooms"]}
    assert set(rooms) == {"Utility", "Bath"}
    assert ents.async_get(old.entity_id) is None
    values = {v["key"]: v["raw"] for v in rooms["Utility"]["values"]}
    assert values["temperature"] == 21 and rooms["Utility"]["level"] == "good"
    assert rooms["Bath"]["level"] == "unknown" and rooms["Bath"]["action"] == "unknown"
    assert coord.data["temp_avg"] is not None and coord.data["level"] == "good"

    # The label says: this one, please.
    label = lr.async_get(hass).async_create("airguard")
    ents.async_update_entity(meter, labels={label.label_id})
    await coord.async_refresh()
    values = {v["key"]: v["raw"] for v in {r["name"]: r for r in coord.data["rooms"]}["Utility"]["values"]}
    assert values["temperature"] == 53.4
