"""Sensors: one per room plus a house summary that feeds the panel."""
from __future__ import annotations

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import PERCENTAGE, UnitOfTemperature
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .coordinator import LuftwaechterCoordinator

# Plain unit string: the ppm constant in homeassistant.const is deprecated (removed in HA 2027.8)
# and the UnitOfRatio replacement only exists in new releases; "ppm" works on every version.
CO2_UNIT = "ppm"

LEVEL_OPTIONS = ["good", "fair", "poor", "unknown"]


def _device(entry: ConfigEntry) -> DeviceInfo:
    return DeviceInfo(identifiers={(DOMAIN, entry.entry_id)}, name="Luftwächter", manufacturer="Dan Stasiak")


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coord: LuftwaechterCoordinator = hass.data[DOMAIN][entry.entry_id]
    known: set[str] = set()

    @callback
    def _add() -> None:
        new = []
        for room in (coord.data or {}).get("rooms", []):
            if room["key"] not in known:
                known.add(room["key"])
                new.append(RoomSensor(coord, entry, room["key"]))
        if new:
            async_add_entities(new)

    async_add_entities([HouseSensor(coord, entry), GoodRoomsSensor(coord, entry), AirScoreSensor(coord, entry), WorstRoomSensor(coord, entry), VentilateRoomsSensor(coord, entry), AverageCo2Sensor(coord, entry), AverageTemperatureSensor(coord, entry), AverageHumiditySensor(coord, entry)])
    _add()
    entry.async_on_unload(coord.async_add_listener(_add))


class HouseSensor(CoordinatorEntity[LuftwaechterCoordinator], SensorEntity):
    """Whole-house model; the sidebar panel reads this entity."""

    _attr_has_entity_name = False
    _attr_name = "Luftwächter House"
    _attr_icon = "mdi:air-filter"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = LEVEL_OPTIONS
    _unrecorded_attributes = frozenset({"rooms", "summary", "outside", "colors", "alt", "attention_rooms", "silent_rooms", "ventilate_rooms", "mold_rooms"})

    def __init__(self, coord: LuftwaechterCoordinator, entry: ConfigEntry) -> None:
        super().__init__(coord)
        self._attr_unique_id = f"{entry.entry_id}_house"
        self._attr_device_info = _device(entry)

    @property
    def native_value(self) -> str:
        return (self.coordinator.data or {}).get("level", "unknown")

    @property
    def extra_state_attributes(self) -> dict:
        d = self.coordinator.data or {}
        return {k: d.get(k) for k in ("rooms", "summary", "outside", "lang", "alt", "colors", "limits", "updated", "attention", "attention_rooms", "worst_room", "stale_min", "good", "total", "silent_rooms", "ventilate", "ventilate_rooms", "co2_avg", "temp_avg", "rh_avg", "mold_rh", "mold", "mold_rooms", "score_today", "score_week")}


class GoodRoomsSensor(CoordinatorEntity[LuftwaechterCoordinator], SensorEntity):
    """Share of rooms with good air, for dashboards and automations."""

    _attr_has_entity_name = False
    _attr_name = "Luftwächter Good rooms"
    _attr_icon = "mdi:check-circle-outline"
    _attr_native_unit_of_measurement = PERCENTAGE
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 0

    def __init__(self, coord: LuftwaechterCoordinator, entry: ConfigEntry) -> None:
        super().__init__(coord)
        self._attr_unique_id = f"{entry.entry_id}_good_rooms"
        self._attr_device_info = _device(entry)

    @property
    def native_value(self) -> int | None:
        d = self.coordinator.data or {}
        total = d.get("total") or 0
        return round(100 * (d.get("good") or 0) / total) if total else None

    @property
    def extra_state_attributes(self) -> dict:
        d = self.coordinator.data or {}
        return {"good": d.get("good", 0), "total": d.get("total", 0)}


class AirScoreSensor(CoordinatorEntity[LuftwaechterCoordinator], SensorEntity):
    """Share of today's time the house had good air (all rooms together); the last 7 days and each room are attributes."""

    _attr_has_entity_name = False
    _attr_name = "Luftwächter Air score today"
    _attr_icon = "mdi:leaf-circle-outline"
    _attr_native_unit_of_measurement = PERCENTAGE
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 0

    def __init__(self, coord: LuftwaechterCoordinator, entry: ConfigEntry) -> None:
        super().__init__(coord)
        self._attr_unique_id = f"{entry.entry_id}_air_score"
        self._attr_device_info = _device(entry)

    @property
    def native_value(self) -> int | None:
        return (self.coordinator.data or {}).get("score_today")

    @property
    def extra_state_attributes(self) -> dict:
        d = self.coordinator.data or {}
        return {
            "week": d.get("score_week"),
            "rooms": {r["name"]: r.get("score", {}) for r in d.get("rooms", [])},
        }


class VentilateRoomsSensor(CoordinatorEntity[LuftwaechterCoordinator], SensorEntity):
    """How many rooms currently advise opening a window; handy for a dashboard badge."""

    _attr_has_entity_name = False
    _attr_name = "Luftwächter Rooms to ventilate"
    _attr_icon = "mdi:window-open-variant"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, coord: LuftwaechterCoordinator, entry: ConfigEntry) -> None:
        super().__init__(coord)
        self._attr_unique_id = f"{entry.entry_id}_ventilate_rooms"
        self._attr_device_info = _device(entry)

    @property
    def native_value(self) -> int:
        return int((self.coordinator.data or {}).get("ventilate", 0))

    @property
    def extra_state_attributes(self) -> dict:
        return {"rooms": (self.coordinator.data or {}).get("ventilate_rooms", [])}


class AverageCo2Sensor(CoordinatorEntity[LuftwaechterCoordinator], SensorEntity):
    """Average CO2 over all rooms that report it."""

    _attr_has_entity_name = False
    _attr_name = "Luftwächter Average CO2"
    _attr_device_class = SensorDeviceClass.CO2
    _attr_native_unit_of_measurement = CO2_UNIT
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 0

    def __init__(self, coord: LuftwaechterCoordinator, entry: ConfigEntry) -> None:
        super().__init__(coord)
        self._attr_unique_id = f"{entry.entry_id}_co2_avg"
        self._attr_device_info = _device(entry)

    @property
    def native_value(self) -> int | None:
        return (self.coordinator.data or {}).get("co2_avg")


class _AverageSensor(CoordinatorEntity[LuftwaechterCoordinator], SensorEntity):
    _attr_has_entity_name = False
    _attr_state_class = SensorStateClass.MEASUREMENT
    _key = ""
    _suffix = ""

    def __init__(self, coord: LuftwaechterCoordinator, entry: ConfigEntry) -> None:
        super().__init__(coord)
        self._attr_unique_id = f"{entry.entry_id}_{self._suffix}"
        self._attr_device_info = _device(entry)

    @property
    def native_value(self):
        return (self.coordinator.data or {}).get(self._key)


class AverageTemperatureSensor(_AverageSensor):
    """Average temperature over all rooms that report it."""

    _attr_name = "Luftwächter Average temperature"
    _attr_device_class = SensorDeviceClass.TEMPERATURE
    _attr_native_unit_of_measurement = UnitOfTemperature.CELSIUS
    _attr_suggested_display_precision = 1
    _key = "temp_avg"
    _suffix = "temp_avg"


class AverageHumiditySensor(_AverageSensor):
    """Average relative humidity over all rooms that report it."""

    _attr_name = "Luftwächter Average humidity"
    _attr_device_class = SensorDeviceClass.HUMIDITY
    _attr_native_unit_of_measurement = PERCENTAGE
    _attr_suggested_display_precision = 0
    _key = "rh_avg"
    _suffix = "rh_avg"


class WorstRoomSensor(CoordinatorEntity[LuftwaechterCoordinator], SensorEntity):
    """Name of the room with the worst air; handy for voice and dashboards."""

    _attr_has_entity_name = False
    _attr_name = "Luftwächter Worst room"
    _attr_icon = "mdi:alert-circle-outline"

    def __init__(self, coord: LuftwaechterCoordinator, entry: ConfigEntry) -> None:
        super().__init__(coord)
        self._attr_unique_id = f"{entry.entry_id}_worst_room"
        self._attr_device_info = _device(entry)

    @property
    def native_value(self) -> str | None:
        return (self.coordinator.data or {}).get("worst_room") or None

    @property
    def extra_state_attributes(self) -> dict:
        d = self.coordinator.data or {}
        return {"level": d.get("level", "unknown"), "attention": d.get("attention", 0)}


class RoomSensor(CoordinatorEntity[LuftwaechterCoordinator], SensorEntity):
    _attr_has_entity_name = False
    _attr_icon = "mdi:air-filter"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = LEVEL_OPTIONS
    _unrecorded_attributes = frozenset({"devices", "sources", "values", "humidity", "temperature", "co2"})

    def __init__(self, coord: LuftwaechterCoordinator, entry: ConfigEntry, key: str) -> None:
        super().__init__(coord)
        self._key = key
        self._attr_unique_id = f"{entry.entry_id}_room_{key}"
        self._attr_device_info = _device(entry)

    def _room(self) -> dict | None:
        for r in (self.coordinator.data or {}).get("rooms", []):
            if r["key"] == self._key:
                return r
        return None

    @property
    def available(self) -> bool:
        return super().available and self._room() is not None

    @property
    def name(self) -> str:
        r = self._room()
        return f"Luftwächter {r['name']}" if r else self._key

    @property
    def native_value(self) -> str:
        r = self._room()
        return r["level"] if r else "unknown"

    @property
    def extra_state_attributes(self) -> dict:
        r = self._room() or {}
        raw = {v["key"]: v["raw"] for v in r.get("values", [])}
        return {
            # The common language of the guardians, see docs/FAMILY.md
            "guardian": DOMAIN, "room": self._key, "room_name": r.get("name"), "humidity": raw.get("humidity"), "temperature": raw.get("temperature"), "co2": raw.get("co2"),
            **{k: r.get(k) for k in ("action", "headline", "detail", "window", "ventMin", "trend", "warn", "mold", "dew", "since", "values", "devices", "sources")},
        }
